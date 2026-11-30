const { createHash, randomUUID } = require('node:crypto');
const { createWriteStream } = require('node:fs');
const { link, lstat, mkdir, mkdtemp, rm, stat } = require('node:fs/promises');
const { basename, join, resolve } = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { setTimeout: delay } = require('node:timers/promises');

const apiOrigin = 'https://open-api-drive.quark.cn';
const sharePageSize = 50;
const audioExtension = /\.(mp3|flac|wav|m4a|aac|ogg|opus|ape|aiff?|wma)$/i;

function shareLink(value) {
    try {
        const url = new URL(value);
        if (url.origin === 'https://pan.quark.cn' && !url.username && !url.password
            && /^\/s\/[a-z0-9_-]+\/?$/i.test(url.pathname)) {
            url.hash = '';
            return url.href;
        }
    } catch {
        // The caller handles invalid share URLs.
    }
    return null;
}

function createQuarkClient({
    clientId = process.env.QUARK_CLIENT_ID,
    signKey = process.env.QUARK_SIGN_KEY,
    accessToken = process.env.QUARK_ACCESS_TOKEN,
    fetchImpl = fetch,
} = {}) {
    if (!clientId || !signKey || !accessToken) {
        throw new Error('请配置你自己的夸克应用凭据 QUARK_CLIENT_ID、QUARK_SIGN_KEY 和 QUARK_ACCESS_TOKEN。');
    }
    if ([clientId, accessToken].some(value => !/^[\x21-\x7e]+$/.test(value) || /[;,"]/.test(value))) {
        throw new Error('夸克应用 ID 或访问令牌格式无效。');
    }

    async function send(url, options) {
        try {
            return await fetchImpl(url, options);
        } catch (error) {
            const code = error.cause?.code;
            throw new Error('夸克 HTTP 请求失败' + (code ? `（${code}）` : '。'));
        }
    }

    async function request(path, { method = 'POST', query = {}, body } = {}) {
        const url = new URL(path, apiOrigin);
        if (url.origin !== apiOrigin) throw new Error('无效的夸克 API 地址。');
        url.searchParams.set('req_id', randomUUID());
        url.searchParams.set('access_token', accessToken);
        for (const [key, value] of Object.entries(query)) {
            if (value != null) url.searchParams.set(key, String(value));
        }
        const time = String(Date.now());
        const signature = createHash('sha256').update(`${method}&${url.pathname}&${time}&${signKey}`).digest('hex');
        const response = await send(url, {
            method,
            headers: {
                accept: 'application/json',
                'content-type': 'application/json',
                'x-pan-client-id': clientId,
                'x-pan-tm': time,
                'x-pan-token': signature,
            },
            body: body === undefined ? undefined : JSON.stringify(body),
            redirect: 'error',
            signal: AbortSignal.timeout(30_000),
        });
        if (!response.ok) {
            await response.body?.cancel();
            throw new Error(`夸克 ${path} 请求失败（HTTP ${response.status}）。`);
        }
        const result = await response.json();
        if (result?.status !== 0 || result.errno || !result.data) {
            throw new Error(`夸克 ${path} 返回错误（${result?.errno || result?.status || '未知错误'}）。`);
        }
        return result.data;
    }

    async function download(url) {
        let target = new URL(url);
        const signal = AbortSignal.timeout(5 * 60_000);
        for (let count = 0; count <= 5; count++) {
            if (target.protocol !== 'https:' || target.username || target.password) {
                throw new Error('夸克返回的下载地址无效。');
            }
            const headers = {};
            if (target.port === '' && (target.hostname === 'quark.cn' || target.hostname.endsWith('.quark.cn'))) {
                headers.cookie = `x_pan_client_id=${clientId};x_pan_access_token=${accessToken}`;
            }
            const response = await send(target, { method: 'GET', headers, redirect: 'manual', signal });
            if ([301, 302, 303, 307, 308].includes(response.status)) {
                const location = response.headers.get('location');
                await response.body?.cancel();
                if (!location) throw new Error('下载重定向缺少目标地址。');
                target = new URL(location, target);
                continue;
            }
            if (!response.ok || !response.body || /(?:text\/html|application\/json)/i.test(response.headers.get('content-type') ?? '')) {
                await response.body?.cancel();
                throw new Error(`夸克未返回音频（HTTP ${response.status}）。`);
            }
            return response.body;
        }
        throw new Error('夸克下载重定向次数过多。');
    }

    return { request, download };
}

function validFid(value) {
    return typeof value === 'string' && /^[\w.|:-]+$/.test(value);
}

async function scanShare(client, input, passcode) {
    const share = shareLink(input);
    if (!share) throw new Error('请输入有效的夸克网盘分享链接。');
    const url = new URL(share);
    const pwdId = url.pathname.split('/')[2];
    const browsing = { pr: 'ucpro', fr: 'third' };
    const root = await client.request('/open/v1/share/detail', { query: browsing, body: {
        pwd_id: pwdId, passcode: passcode ?? url.searchParams.get('pwd') ?? '', page: 1, size: sharePageSize, force: 0,
    } });
    const stoken = root.token_info?.stoken;
    if (typeof stoken !== 'string' || !stoken) throw new Error('分享详情缺少授权令牌。');

    const folders = [{ fid: '0', path: '' }];
    const visited = new Set(['0']);
    const audio = new Map();
    for (const folder of folders) {
        const seen = new Set();
        for (let page = 1; ; page++) {
            const files = folder.fid === '0' && page === 1 ? root.detail_info?.list
                : (await client.request('/open/v1/share/page_detail', { method: 'GET', query: {
                    ...browsing, pwd_id: pwdId, stoken, pdir_fid: folder.fid, _page: page,
                    _size: sharePageSize, _fetch_total: 1, _fetch_share: 1,
                } })).list;
            if (!Array.isArray(files)) throw new Error('夸克未返回有效的分享文件列表。');
            if (page > 1 && files.length && files.every(file => seen.has(file?.fid))) {
                throw new Error('夸克重复返回同一页，无法确认完整文件列表。');
            }
            for (const entry of files) {
                if (!validFid(entry?.fid) || typeof entry.filename !== 'string') {
                    throw new Error('夸克分享返回了无效的文件条目。');
                }
                const { fid, filename, size } = entry;
                seen.add(fid);
                const path = folder.path + filename;
                if (String(entry.file_type) === '0' && !visited.has(fid)) {
                    visited.add(fid);
                    folders.push({ fid, path: path + '/' });
                } else if (String(entry.file_type) === '1' && audioExtension.test(filename) && !audio.has(fid)) {
                    audio.set(fid, { fid, filename, path, size, grant: entry.share_fid_token });
                }
            }
            if (files.length < sharePageSize) break;
        }
    }
    return { pwdId, stoken, audio };
}

async function getAudioFiles(url, { client = createQuarkClient(), passcode } = {}) {
    const { audio } = await scanShare(client, url, passcode);
    return [...audio.values()].map(({ fid, filename, path, size }) => ({ fid, filename, path, size }));
}

async function findSavedFile(client, directoryFid, selected) {
    const matches = new Set();
    const cursors = new Set();
    let cursor;
    do {
        const page = await client.request('/open/v1/file/list', { body: {
            parent_fid: directoryFid, sort: 'updated_at:desc', size: 50, query_cursor: cursor,
        } });
        if (typeof page.last_page !== 'boolean' || (page.file_list != null && !Array.isArray(page.file_list))) {
            throw new Error('夸克转存目录返回了无效的文件列表。');
        }
        for (const file of page.file_list ?? []) {
            if (String(file?.file_type) === '1' && file.filename === selected.filename
                && (!Number.isSafeInteger(selected.size) || file.size === selected.size)) {
                if (!validFid(file.fid)) throw new Error('夸克未返回转存后的文件 ID。');
                matches.add(file.fid);
            }
        }
        if (page.last_page) break;
        cursor = page.next_query_cursor;
        const key = JSON.stringify(cursor);
        if (!cursor || cursors.has(key)) throw new Error('夸克转存目录分页游标无效。');
        cursors.add(key);
    } while (true);
    if (matches.size > 1) throw new Error('转存目录内有多个同名文件，无法确定下载目标。');
    return matches.values().next().value;
}

async function ensureSaved(client, { pwdId, stoken }, selected) {
    const key = createHash('sha256').update(JSON.stringify([pwdId, selected.fid])).digest('hex').slice(0, 24);
    const { fid: folderFid } = await client.request('/open/v1/dir', { body: { dir_path: 'My-Music-Demo-' + key } });
    if (!validFid(folderFid)) throw new Error('夸克未返回转存目录 ID。');
    const existing = await findSavedFile(client, folderFid, selected);
    if (existing) return existing;

    const { task_id: taskId } = await client.request('/open/v1/share/saveas', { body: {
        pwd_id: pwdId, stoken, fid_list: [selected.fid],
        fid_token_list: [selected.grant], to_pdir_fid: folderFid,
    } });
    if (!taskId) throw new Error('夸克未返回转存任务 ID。');

    const until = Date.now() + 15 * 60_000;
    while (Date.now() < until) {
        const task = await client.request('/open/v1/task/query', { body: { task_id: taskId } });
        if (task.status === 2) {
            if (task.save_as?.to_pdir_fid && task.save_as.to_pdir_fid !== folderFid) {
                throw new Error('夸克未将音频转存到本次目录。');
            }
            const saved = await findSavedFile(client, folderFid, selected);
            if (!saved) throw new Error('转存已完成，但目录中没有找到选中的音频。');
            return saved;
        }
        if (task.status !== 0 && task.status !== 1) {
            throw new Error(`夸克转存任务未完成（${task.fail_code || task.status || '未知状态'}）。`);
        }
        await delay(2000);
    }
    throw new Error('夸克转存任务等待超时。');
}

const inFlight = new WeakMap();

function saveOnce(client, share, selected) {
    if (!inFlight.has(client)) inFlight.set(client, new Map());
    const transfers = inFlight.get(client);
    const key = JSON.stringify([share.pwdId, selected.fid]);
    if (!transfers.has(key)) {
        transfers.set(key, ensureSaved(client, share, selected).finally(() => transfers.delete(key)));
    }
    return transfers.get(key);
}

function selectAudio(audio, fid) {
    if (!audio.size) throw new Error('分享里没有找到音频文件。');
    if (!fid && audio.size > 1) {
        throw new Error(`找到 ${audio.size} 首音频，请从列表中指定一首。`);
    }
    const selected = fid ? audio.get(fid) : audio.values().next().value;
    if (!selected) throw new Error('指定的 FID 不在该分享的音频列表中。');
    if (basename(selected.filename) !== selected.filename || /[\\/\0]/.test(selected.filename)) {
        throw new Error('分享中的音频文件名无效。');
    }
    return selected;
}

async function localDestination(output, filename) {
    const destination = resolve(output, filename);
    const existing = await lstat(destination).catch(error => {
        if (error.code !== 'ENOENT') throw error;
        return null;
    });
    if (existing) throw new Error(`本地已有同名文件，请选择其他下载目录：${filename}`);
    return destination;
}

async function publishAudio(file, destination, selected, expectedSize) {
    const { size } = await stat(file);
    if (size === 0 || [selected.size, expectedSize].some(expected => Number.isSafeInteger(expected) && expected !== size)) {
        throw new Error('下载音频的大小和网盘清单不符。');
    }
    await link(file, destination);
    return { filePath: destination, filename: selected.filename, size };
}

async function downloadShareAudio(url, { client = createQuarkClient(), fid, output = 'downloads', passcode } = {}) {
    const share = await scanShare(client, url, passcode);
    const selected = selectAudio(share.audio, fid);
    if (typeof selected.grant !== 'string' || !selected.grant) {
        throw new Error('分享没有返回选中文件的转存授权。');
    }
    const directory = resolve(output);
    const destination = await localDestination(output, selected.filename);

    const savedFid = await saveOnce(client, share, selected);
    const info = await client.request('/open/v1/file/get_download_url', { body: { fid: savedFid } });
    if (!info.download_url) throw new Error('夸克未返回文件下载地址。');
    await mkdir(directory, { recursive: true });
    const temp = await mkdtemp(join(directory, '.quark-'));
    try {
        const file = join(temp, 'audio');
        await pipeline(Readable.fromWeb(await client.download(info.download_url)), createWriteStream(file, { flags: 'wx' }));
        return await publishAudio(file, destination, selected, info.size);
    } finally {
        await rm(temp, { recursive: true, force: true });
    }
}

module.exports = { audioExtension, createQuarkClient, downloadShareAudio, getAudioFiles, localDestination, publishAudio, selectAudio, shareLink, validFid };
