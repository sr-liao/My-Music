const { spawn } = require('node:child_process');
const { createHash } = require('node:crypto');
const { constants } = require('node:fs');
const { copyFile, mkdir, mkdtemp, readFile, realpath, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { createInterface } = require('node:readline');
const { dirname, isAbsolute, join, relative, resolve, sep } = require('node:path');
const { audioExtension, localDestination, publishAudio, selectAudio, shareLink, validFid } = require('./quark');

async function inTemp(prefix, operation) {
    const directory = await mkdtemp(prefix);
    try {
        return await operation(directory);
    } finally {
        await rm(directory, { recursive: true, force: true });
    }
}

async function ownFile(directory, value) {
    if (typeof value !== 'string' || !value) throw new Error('夸克没有返回文件路径。');
    const path = await realpath(resolve(directory, value));
    const rel = relative(await realpath(directory), path);
    if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel)) {
        throw new Error('夸克返回的文件路径超出了任务目录。');
    }
    return path;
}

async function prepareBundledScript() {
    const source = join(__dirname, 'vendor', 'quark');
    const privateRoot = join(__dirname, '.quark-runtime');
    const scripts = join(privateRoot, '1.0.25', 'scripts');
    await mkdir(privateRoot, { mode: 0o700, recursive: true });
    await mkdir(scripts, { mode: 0o700, recursive: true });
    for (const name of ['quark-drive.cjs', 'hash-worker.cjs']) {
        await copyFile(join(source, name), join(scripts, name), constants.COPYFILE_EXCL).catch(error => {
            if (error.code !== 'EEXIST') throw error;
        });
    }
    return join(scripts, 'quark-drive.cjs');
}

function createOfficialQuarkClient({ script } = {}) {
    let entry;
    const scratch = operation => inTemp(join(tmpdir(), 'my-music-quark-'), operation);
    const transfers = new Map();
    let pendingAuthorization;

    async function run(cwd, action, ...args) {
        entry ??= script ? Promise.resolve(resolve(script)) : prepareBundledScript();
        const cli = await entry;
        const onProgress = typeof args.at(-1) === 'function' ? args.pop() : undefined;
        const child = spawn(process.execPath, [cli, action, ...args], {
            cwd,
            stdio: ['ignore', 'pipe', action === 'login' ? 'inherit' : 'ignore'],
            signal: AbortSignal.timeout(16 * 60_000),
        });
        let error;
        child.on('error', cause => { error = cause; });
        const closed = new Promise(resolve => child.once('close', code => resolve({ code, error })));
        const rows = [];
        for await (const line of createInterface({ input: child.stdout, crlfDelay: Infinity })) {
            let row;
            try { row = JSON.parse(line); } catch { continue; }
            if (row?.type === 'result') rows.push(row);
            if (onProgress && row?.type === 'progress' && row.action === action && Number.isFinite(row.data?.current)) {
                onProgress({ transferred: row.data.current, total: row.data.total });
            }
        }
        const status = await closed;
        const result = rows.findLast(row => row.action === action) ?? rows.findLast(row => row.code !== 0);
        if (status.error?.name === 'AbortError') throw new Error(`夸克 ${action} 超时。`);
        if (result?.code === -104 || /无法识别当前 Agent 环境/.test(result?.msg ?? '')) {
            const error = new Error('夸克官方 Skill 拒绝了当前运行环境（-104）。独立终端可使用自有应用的 HTTP 授权，配置见 demo/README.md。');
            error.code = 'QUARK_UNSUPPORTED_RUNTIME';
            throw error;
        }
        if (result?.action === 'not_authenticated' || result?.code === -1408 || /未登录|未完成授权/.test(result?.msg ?? '')) {
            const error = new Error('夸克尚未授权，请先通过 demo 发起登录。');
            error.code = 'QUARK_AUTH_REQUIRED';
            throw error;
        }
        if (status.code !== 0 || result?.code !== 0) {
            const msg = result?.msg?.replace(/https?:\/\/[^\s"'<>]+/gi, '[链接]');
            throw new Error(`夸克 ${action} 失败${msg ? '：' + msg : '，请检查官方脚本和网络。'}`);
        }
        return result.data;
    }

    function authorize() {
        if (!pendingAuthorization) {
            pendingAuthorization = scratch(async cwd => {
                await run(cwd, 'login');
            }).finally(() => { pendingAuthorization = undefined; });
        }
        return pendingAuthorization;
    }

    function shareArgs(input, passcode) {
        const url = shareLink(input);
        if (!url) throw new Error('请输入有效的夸克网盘分享链接。');
        return ['--url', url, ...(passcode ? ['--passcode', passcode] : [])];
    }

    async function readShare(cwd, args) {
        const audio = new Map();
        const folders = [{ fid: '0', path: '' }];
        const visited = new Set(['0']);
        for (const folder of folders) {
            const seen = new Set();
            for (let page = 1; ; page++) {
                const result = await run(cwd, 'share-detail', ...args, '--pdir-fid', folder.fid,
                    '--page', String(page), '--size', '50');
                if (!Array.isArray(result?.files)) throw new Error('夸克分享返回了无效的文件列表。');
                if (page > 1 && result.files.length && result.files.every(file => seen.has(file?.fid))) {
                    throw new Error('夸克重复返回同一页，无法确认完整文件列表。');
                }
                for (const file of result.files) {
                    if (!validFid(file?.fid) || typeof file.filename !== 'string') {
                        throw new Error('夸克分享返回了无效的文件条目。');
                    }
                    const { fid, filename, size } = file;
                    seen.add(fid);
                    const path = folder.path + filename;
                    if (String(file.file_type) === '0' && !visited.has(fid)) {
                        visited.add(fid);
                        folders.push({ fid, path: path + '/' });
                    } else if (String(file.file_type) === '1' && audioExtension.test(filename) && !audio.has(fid)) {
                        audio.set(fid, { fid, filename, path, size });
                    }
                }
                if (result.files.length < 50) break;
            }
        }
        return audio;
    }

    async function list(input, { passcode } = {}) {
        const args = shareArgs(input, passcode);
        return scratch(async cwd => [...(await readShare(cwd, args)).values()]);
    }

    async function findSaved(cwd, folder, selected) {
        const result = await run(cwd, 'browse', '--all', '--parent-fid', folder, '--task-dir', cwd);
        if (result?.hasMore !== false) throw new Error('夸克没有返回完整的转存目录。');
        const artifact = await ownFile(cwd, result.file_path);
        const files = (await readFile(artifact, 'utf8')).split(/\r?\n/).filter(Boolean)
            .map(line => JSON.parse(line));
        const matches = files.filter(file => String(file?.file_type) === '1' && file.filename === selected.filename
            && (!Number.isSafeInteger(selected.size) || file.size === selected.size));
        if (matches.length > 1) throw new Error('转存目录内有多个同名文件，无法确定下载目标。');
        if (matches[0] && !validFid(matches[0].fid)) throw new Error('夸克未返回转存后的文件 ID。');
        return matches[0]?.fid;
    }

    async function ensureSaved(cwd, args, folderName, selected) {
        const directory = await run(cwd, 'create-folder', '--dir-path', folderName);
        if (!validFid(directory?.fid)) throw new Error('夸克未返回转存目录 ID。');
        const existing = await findSaved(cwd, directory.fid, selected);
        if (existing) return existing;
        const saved = await run(cwd, 'saveas', ...args, '--fid-list', selected.fid, '--to-pdir-fid', directory.fid);
        if (saved?.status !== 2 || (saved.save_as?.to_pdir_fid && saved.save_as.to_pdir_fid !== directory.fid)) {
            throw new Error('夸克未确认转存到本次任务目录。');
        }
        const fid = await findSaved(cwd, directory.fid, selected);
        if (!fid) throw new Error('转存已完成，但目录中没有找到选中的音频。');
        return fid;
    }

    async function download(input, { fid, output = 'downloads', passcode, metadata, onProgress } = {}) {
        const args = shareArgs(input, passcode);
        return scratch(async cwd => {
            const selected = selectAudio(await readShare(cwd, args), fid);
            const destination = await localDestination(output, selected.filename, metadata);
            const shareId = new URL(args[1]).pathname.split('/')[2];
            const id = createHash('sha256').update(JSON.stringify([shareId, selected.fid])).digest('hex').slice(0, 24);
            if (!transfers.has(id)) {
                transfers.set(id, ensureSaved(cwd, args, 'My-Music-Demo-' + id, selected)
                    .finally(() => transfers.delete(id)));
            }
            const savedFid = await transfers.get(id);
            await mkdir(dirname(destination), { recursive: true });
            return inTemp(join(dirname(destination), '.quark-'), async directory => {
                const args = ['--fid', savedFid, '--output-dir', directory];
                const result = await run(cwd, 'download', ...args, ...(onProgress ? [onProgress] : []));
                const local = await publishAudio(await ownFile(directory, result?.filePath), destination, selected, undefined, metadata);
                return { ...local, cleanupWarning: '本地下载已完成。官方 Skill 未提供清理转存文件的命令。' };
            });
        });
    }

    return { authorize, list, download };
}

module.exports = { createOfficialQuarkClient };
