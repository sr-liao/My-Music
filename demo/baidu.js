const { createHash } = require('node:crypto');
const { constants } = require('node:fs');
const { open } = require('node:fs/promises');
const { basename, dirname, isAbsolute, relative, resolve, sep, posix } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const fileApi = 'https://pan.baidu.com/rest/2.0/xpan/file';
const partApi = 'https://d.pcs.baidu.com/rest/2.0/pcs/superfile2';
const partSize = 4 * 1024 * 1024;

function pathSegment(value) {
    return value && value !== '.' && value !== '..' && !/[\\/:*?"<>|\x00-\x1f\x7f]/.test(value);
}

function md5(bytes) {
    return createHash('md5').update(bytes).digest('hex');
}

async function readPart(file, buffer, length, position) {
    let offset = 0;
    while (offset < length) {
        const { bytesRead } = await file.read(buffer, offset, length - offset, position + offset);
        if (!bytesRead) throw new Error('本地文件在上传过程中发生变化。');
        offset += bytesRead;
    }
    return buffer.subarray(0, length);
}

function normalizeBaiduDirectory(remoteRoot) {
    if (typeof remoteRoot !== 'string' || !/^\/[^/]/.test(remoteRoot)) {
        throw new Error('BAIDU_UPLOAD_DIR 须为已授权的百度网盘绝对目录，例如 /apps/My-Music。');
    }
    const clean = remoteRoot.replace(/\/+$/, '');
    if (!clean.slice(1).split('/').every(pathSegment)) {
        throw new Error('BAIDU_UPLOAD_DIR 须为已授权的百度网盘绝对目录，例如 /apps/My-Music。');
    }
    return clean;
}

function createBaiduRequest(accessToken, fetchImpl) {
    return async function request(endpoint, method, { query = {}, body, signal } = {}) {
        const url = new URL(endpoint);
        url.search = new URLSearchParams({ method, access_token: accessToken, ...query });
        const timeout = AbortSignal.timeout(endpoint === partApi ? 180_000 : 30_000);
        let response;
        try {
            response = await fetchImpl(url, {
                method: body ? 'POST' : 'GET', body, redirect: 'error',
                signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
            });
        } catch {
            throw new Error(`百度网盘 ${method} 网络请求失败。`);
        }
        const result = await response.json().catch(() => null);
        const code = result?.errno ?? result?.error_code;
        const errno = code == null ? undefined : Number(code);
        if (response.ok && (errno === 0 || (endpoint === partApi && errno === undefined && result?.md5))) return result;
        const errorCode = Number.isSafeInteger(errno) && errno !== 0 ? `，错误码 ${errno}` : '';
        const hint = [-6, 110, 111].includes(errno) ? ' 请检查目录授权，必要时在终端菜单 4 重新授权。' : '';
        throw Object.assign(new Error(`百度网盘 ${method} 失败（HTTP ${response.status}${errorCode}）。${hint}`), {
            errno, status: response.status,
        });
    };
}

async function listBaiduDirectory(request, dir, start, limit, signal) {
    const { list } = await request(fileApi, 'list', { query: { dir, start, limit }, signal });
    if (list == null) return [];
    if (!Array.isArray(list)) throw new Error('百度网盘未返回有效的目录文件列表。');
    return list;
}

async function verifyBaiduDirectory(accessToken, remoteRoot, fetchImpl, signal) {
    await listBaiduDirectory(createBaiduRequest(accessToken, fetchImpl), remoteRoot, 0, 1, signal);
}

function createBaiduUploader({
    accessToken = process.env.BAIDU_ACCESS_TOKEN,
    remoteRoot = process.env.BAIDU_UPLOAD_DIR,
    fetchImpl = fetch,
} = {}) {
    if (!accessToken) throw new Error('请先授权百度网盘，或在 demo/.env 中配置 BAIDU_ACCESS_TOKEN。');
    remoteRoot = normalizeBaiduDirectory(remoteRoot);
    const request = createBaiduRequest(accessToken, fetchImpl);

    function form(method, fields) {
        return request(fileApi, method, { body: new URLSearchParams(fields) });
    }

    async function uploadPart(path, uploadId, index, body) {
        const maxAttempts = 3;
        for (let attempt = 1; ; attempt += 1) {
            try {
                return await request(partApi, 'upload', {
                    query: { type: 'tmpfile', path, uploadid: uploadId, partseq: index }, body,
                });
            } catch (error) {
                if (![500, 502, 503, 504].includes(error.status)) throw error;
                if (attempt === maxAttempts) {
                    throw new Error(`第 ${index + 1} 个分片重试 ${maxAttempts - 1} 次后仍失败。${error.message}`, { cause: error });
                }
                await delay(500 * 2 ** (attempt - 1));
            }
        }
    }

    async function ensureDirectory(path) {
        try {
            const created = await form('create', { path, isdir: 1, size: 0, rtype: 0 });
            if (created.path && created.path !== path) throw new Error('百度网盘返回的目录和目标目录不一致。');
        } catch (error) {
            if (error.errno !== -8) throw error;
            await listBaiduDirectory(request, path, 0, 1);
        }
    }

    async function findExistingFile(path) {
        const dir = posix.dirname(path);
        const limit = 1000;
        let previousPage;
        for (let start = 0; ; start += limit) {
            const page = await listBaiduDirectory(request, dir, start, limit);
            const match = page.find(item => item.path === path);
            if (match || page.length < limit) return match;
            if (page[0]?.path === previousPage) throw new Error('百度网盘返回了重复的文件列表。');
            previousPage = page[0]?.path;
        }
    }

    async function uploadFile(localPath, path, reportProgress) {
        const file = await open(localPath, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
        try {
            const initial = await file.stat();
            const { size, mtimeMs } = initial;
            if (!size || !initial.isFile()) throw new Error('百度网盘上传需要非空的本地文件。');
            let transferred = 0;
            reportProgress(0, size);
            const buffer = Buffer.allocUnsafe(Math.min(size, partSize));
            const hashes = [];
            const content = createHash('md5');
            for (let offset = 0; offset < size; offset += partSize) {
                const bytes = await readPart(file, buffer, Math.min(partSize, size - offset), offset);
                hashes.push(md5(bytes));
                content.update(bytes);
            }
            const fullMd5 = content.digest('hex');
            const common = { path, size, isdir: 0, rtype: 0, block_list: JSON.stringify(hashes) };
            try {
                const pending = await form('precreate', { ...common, autoinit: 1 });
                if (pending.path && pending.path !== path) throw new Error('百度网盘返回的上传路径和配置不一致。');
                if (Number(pending.return_type) === 2) return size;
                const indexes = pending.block_list;
                if (typeof pending.uploadid !== 'string' || !pending.uploadid || !Array.isArray(indexes)
                    || !indexes.every(index => Number.isInteger(index) && index >= 0 && index < hashes.length)) {
                    throw new Error('百度网盘未返回有效的上传分片信息。');
                }
                for (const index of new Set(indexes)) {
                    const offset = index * partSize;
                    const bytes = await readPart(file, buffer, Math.min(partSize, size - offset), offset);
                    if (md5(bytes) !== hashes[index]) throw new Error('本地文件在上传过程中发生变化。');
                    const body = new FormData();
                    body.set('file', new Blob([bytes]), basename(localPath));
                    const part = await uploadPart(path, pending.uploadid, index, body);
                    if (typeof part.md5 !== 'string' || part.md5.toLowerCase() !== hashes[index]) {
                        throw new Error('百度网盘上传分片的完整性校验失败。');
                    }
                    transferred += bytes.length;
                    reportProgress(transferred, size);
                }
                const current = await file.stat();
                if (size !== current.size || mtimeMs !== current.mtimeMs) throw new Error('本地文件在上传过程中发生变化。');
                const uploaded = await form('create', { ...common, uploadid: pending.uploadid });
                if ((uploaded.path && uploaded.path !== path) || (uploaded.size != null && Number(uploaded.size) !== size)) {
                    throw new Error('百度网盘返回的上传路径或文件大小不一致。');
                }
            } catch (error) {
                if (error.errno !== -8) throw error;
                const previous = await findExistingFile(path);
                if (!previous || Number(previous.isdir) !== 0 || Number(previous.size) !== size
                    || typeof previous.md5 !== 'string' || previous.md5.toLowerCase() !== fullMd5) {
                    throw new Error('百度网盘已有同名文件，且无法确认内容一致。');
                }
            }
            return size;
        } finally {
            await file.close();
        }
    }

    return async function uploadDownload(result, { output = 'downloads', onFile, onProgress } = {}) {
        const localDirectory = dirname(resolve(result.filePath));
        const relativeDir = relative(resolve(output), localDirectory);
        const folders = relativeDir ? relativeDir.split(sep) : [];
        if (isAbsolute(relativeDir) || !folders.every(pathSegment)) throw new Error('本地歌曲目录不在保存目录中。');
        const files = [...new Set([result.filePath, result.lyricsPath, result.coverPath].filter(Boolean))].map(resolvePath => resolve(resolvePath));
        if (!files.every(path => dirname(path) === localDirectory && pathSegment(basename(path)))) {
            throw new Error('音频、歌词和封面须有有效的文件名，并位于同一个目录。');
        }
        let directory = remoteRoot;
        for (const folder of folders) {
            directory = posix.join(directory, folder);
            await ensureDirectory(directory);
        }
        const uploaded = [];
        for (const localPath of files) {
            const remotePath = posix.join(directory, basename(localPath));
            const index = uploaded.length + 1;
            const reportProgress = (transferred, total, done = false) => {
                onProgress?.({ index, count: files.length, transferred, total, done });
            };
            let size;
            try {
                size = await uploadFile(localPath, remotePath, reportProgress);
            } catch (error) {
                throw new Error(`${basename(localPath)} 上传未完成（已处理 ${uploaded.length}/${files.length} 个文件）。${error.message}`);
            }
            uploaded.push(remotePath);
            reportProgress(size, size, true);
            onFile?.({ name: basename(localPath), completed: uploaded.length, total: files.length });
        }
        return { directory, files: uploaded };
    };
}

module.exports = { createBaiduUploader, normalizeBaiduDirectory, verifyBaiduDirectory };
