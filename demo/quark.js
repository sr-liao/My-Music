const { createHash } = require('node:crypto');
const { createWriteStream } = require('node:fs');
const { lstat, mkdir, mkdtemp, rm, stat } = require('node:fs/promises');
const { basename, dirname, join, resolve } = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { setTimeout: delay } = require('node:timers/promises');

const { bindQuarkApi, createQuarkClient } = require('./quark-api');
const { publishSongFiles, songOutputDirectory } = require('./song-assets');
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

function validFid(value) {
    return typeof value === 'string' && /^[\w.|:~-]+$/.test(value) && value !== '~';
}

function fileIdentity(fid) {
    // IDs starting with "~" are fully opaque and can differ between requests.
    return typeof fid === 'string' ? fid.split('~', 1)[0] || undefined : undefined;
}

function sameSavedFile(first, second) {
    if (!second) return false;
    if (first.fid === second.fid) return true;
    const firstId = fileIdentity(first.fid);
    const secondId = fileIdentity(second.fid);
    if (firstId && secondId) return firstId === secondId;
    // Both entries were uniquely matched inside the same Demo transfer directory.
    return first.created_at != null && first.created_at === second.created_at
        && first.updated_at === second.updated_at && first.filename === second.filename && first.size === second.size;
}

async function scanShare(api, input, passcode) {
    const share = shareLink(input);
    if (!share) throw new Error('请输入有效的夸克网盘分享链接。');
    const url = new URL(share);
    const pwdId = url.pathname.split('/')[2];
    const root = await api.getShareDetail({
        pwdId, passcode: passcode ?? url.searchParams.get('pwd') ?? '', size: sharePageSize,
    });
    const stoken = root.token_info?.stoken;
    if (typeof stoken !== 'string' || !stoken) throw new Error('分享详情缺少授权令牌。');

    const folders = [{ fid: '0', path: '' }];
    const visited = new Set(['0']);
    const audio = new Map();
    for (const folder of folders) {
        const seen = new Set();
        for (let page = 1; ; page++) {
            const files = folder.fid === '0' && page === 1 && root.list != null ? root.list
                : (await api.getSharePage({ pwdId, stoken, folderFid: folder.fid, page, size: sharePageSize })).list;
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
    const { audio } = await scanShare(client.api ?? bindQuarkApi(client), url, passcode);
    return [...audio.values()].map(({ fid, filename, path, size }) => ({ fid, filename, path, size }));
}

async function findSavedFile(api, directoryFid, selected) {
    const matches = new Map();
    const cursors = new Set();
    let cursor;
    do {
        const page = await api.listFiles({ folderFid: directoryFid, cursor });
        if (typeof page.last_page !== 'boolean' || (page.file_list != null && !Array.isArray(page.file_list))) {
            throw new Error('夸克转存目录返回了无效的文件列表。');
        }
        for (const file of page.file_list ?? []) {
            if (String(file?.file_type) === '1' && file.filename === selected.filename
                && (!Number.isSafeInteger(selected.size) || file.size === selected.size)) {
                if (!validFid(file.fid)) throw new Error('夸克返回的转存文件 ID 缺失或格式无效。');
                const parent = fileIdentity(file.parent_fid);
                const directory = fileIdentity(directoryFid);
                if (parent && directory && parent !== directory) {
                    throw new Error('夸克返回的文件不在本次转存目录中。');
                }
                matches.set(fileIdentity(file.fid) ?? file.fid, file);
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

async function ensureSaved(api, { pwdId, stoken }, selected) {
    const key = createHash('sha256').update(JSON.stringify([pwdId, selected.fid])).digest('hex').slice(0, 24);
    const { fid: folderFid } = await api.createDirectory({ path: 'My-Music-Demo-' + key });
    if (!validFid(folderFid)) throw new Error('夸克未返回转存目录 ID。');
    const existing = await findSavedFile(api, folderFid, selected);
    if (existing) return { file: existing, folderFid };

    const transfer = await api.saveShareFiles({
        pwdId, stoken, fids: [selected.fid], grants: [selected.grant], folderFid,
    });
    let task = transfer;
    const until = Date.now() + 15 * 60_000;
    while (Date.now() < until) {
        if (task.status === 2) {
            const taskFolder = fileIdentity(task.save_as?.to_pdir_fid);
            const directory = fileIdentity(folderFid);
            if (taskFolder && directory && taskFolder !== directory) {
                throw new Error('夸克未将音频转存到本次目录。');
            }
            const saved = await findSavedFile(api, folderFid, selected);
            if (!saved) throw new Error('转存已完成，但目录中没有找到选中的音频。');
            return { file: saved, folderFid };
        }
        if (task.status !== undefined && task.status !== 0 && task.status !== 1) {
            throw new Error(`夸克转存任务未完成（${task.fail_code || task.status || '未知状态'}）。`);
        }
        if (!transfer.task_id) throw new Error('夸克未返回转存任务 ID。');
        if (task !== transfer) await delay(2000);
        task = await api.getTask(transfer.task_id);
    }
    throw new Error('夸克转存任务等待超时。');
}

const inFlight = new WeakMap();

async function withSavedFile(client, api, share, selected, operation) {
    if (!inFlight.has(client)) inFlight.set(client, new Map());
    const transfers = inFlight.get(client);
    const key = JSON.stringify([share.pwdId, selected.fid]);
    let transfer = transfers.get(key);
    if (transfer?.cleanup) {
        await transfer.cleanup;
        transfer = transfers.get(key);
    }
    if (!transfer) {
        transfer = { savedFile: ensureSaved(api, share, selected), active: 0, keep: false };
        transfers.set(key, transfer);
    }

    transfer.active++;
    let savedFile;
    let result;
    try {
        savedFile = await transfer.savedFile;
        result = await operation(savedFile.file.fid);
    } catch (error) {
        transfer.keep = true;
        throw error;
    } finally {
        transfer.active--;
        if (transfer.active === 0) {
            if (result && !transfer.keep) {
                transfer.cleanup = cleanSavedFile(api, savedFile, selected)
                    .finally(() => transfers.delete(key));
                Object.assign(result, await transfer.cleanup);
            } else {
                transfers.delete(key);
            }
        }
    }
    return result;
}

async function cleanSavedFile(api, { file, folderFid }, selected) {
    try {
        // Confirm the same file is still in this transfer's directory.
        const latest = await findSavedFile(api, folderFid, selected);
        if (!sameSavedFile(file, latest)) {
            throw new Error('转存目录中的文件已变化。');
        }
        await api.deleteSavedFile(latest.fid);
        for (let attempt = 0; attempt < 5; attempt++) {
            if (attempt > 0) await delay(500);
            if (!await findSavedFile(api, folderFid, selected)) return { cleanup: 'deleted' };
        }
    } catch {
        // The local download is complete even if Quark rejects cleanup.
    }
    return { cleanupWarning: '本地下载已完成，夸克转存副本未能确认清理，请在网盘中检查。' };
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

async function localDestination(output, filename, metadata) {
    const destination = resolve(songOutputDirectory(output, filename, metadata), filename);
    const existing = await lstat(destination).catch(error => {
        if (error.code !== 'ENOENT') throw error;
        return null;
    });
    if (existing) throw new Error(`本地已有同名文件，请选择其他下载目录：${filename}`);
    return destination;
}

async function publishAudio(file, destination, selected, expectedSize, metadata) {
    const { size } = await stat(file);
    if (size === 0 || [selected.size, expectedSize].some(expected => Number.isSafeInteger(expected) && expected !== size)) {
        throw new Error('下载音频的大小和网盘清单不符。');
    }
    const assets = await publishSongFiles(file, destination, metadata);
    return { filePath: destination, filename: selected.filename, size, ...assets };
}

async function downloadShareAudio(url, {
    client = createQuarkClient(), fid, output = 'downloads', passcode, metadata, onProgress,
} = {}) {
    const api = client.api ?? bindQuarkApi(client);
    const share = await scanShare(api, url, passcode);
    const selected = selectAudio(share.audio, fid);
    if (typeof selected.grant !== 'string' || !selected.grant) {
        throw new Error('分享没有返回选中文件的转存授权。');
    }
    const destination = await localDestination(output, selected.filename, metadata);
    const directory = dirname(destination);

    return withSavedFile(client, api, share, selected, async savedFid => {
        const info = await api.getDownloadUrl(savedFid);
        if (!info.download_url) throw new Error('夸克未返回文件下载地址。');
        await mkdir(directory, { recursive: true });
        const temp = await mkdtemp(join(directory, '.quark-'));
        try {
            const file = join(temp, 'audio');
            const total = [info.size, selected.size].find(size => Number.isSafeInteger(size) && size > 0);
            const progress = async function* (source) {
                let transferred = 0;
                onProgress?.({ transferred, total });
                for await (const chunk of source) {
                    yield chunk;
                    transferred += chunk.byteLength;
                    onProgress?.({ transferred, total });
                }
            };
            await pipeline(Readable.fromWeb(await client.download(info.download_url)), progress, createWriteStream(file, { flags: 'wx' }));
            return await publishAudio(file, destination, selected, info.size, metadata);
        } finally {
            await rm(temp, { recursive: true, force: true });
        }
    });
}

module.exports = { audioExtension, createQuarkClient, downloadShareAudio, getAudioFiles, localDestination, publishAudio, selectAudio, shareLink, validFid };
