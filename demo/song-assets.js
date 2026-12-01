const { link, lstat, readFile, rm, writeFile } = require('node:fs/promises');
const { basename, dirname, extname, join } = require('node:path');

const coverExtensions = new Map([
    ['image/jpeg', '.jpg'], ['image/png', '.png'], ['image/webp', '.webp'],
    ['image/gif', '.gif'], ['image/avif', '.avif'],
]);

function directoryName(value, fallback) {
    if (typeof value !== 'string') return fallback;
    const cleaned = value.replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g, '_').replace(/^[.\s]+|[.\s]+$/g, '');
    let name = '';
    let bytes = 0;
    for (const character of cleaned) {
        bytes += Buffer.byteLength(character);
        if (bytes > 180) break;
        name += character;
    }
    name = name.replace(/[.\s]+$/g, '') || fallback;
    return /^(?:CON|PRN|AUX|NUL|COM[1-9¹²³]|LPT[1-9¹²³])(?:\.|$)/i.test(name) ? '_' + name : name;
}

function songOutputDirectory(output, filename, metadata) {
    if (!metadata || !('artist' in metadata || 'title' in metadata)) return output;
    const artist = directoryName(metadata.artist, '未知歌手');
    const fallbackTitle = directoryName(basename(filename, extname(filename)), '未知歌曲');
    return join(output, artist, directoryName(metadata.title, fallbackTitle));
}

async function fetchCover(value) {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) {
        throw new Error('歌曲海返回的封面地址无效。');
    }
    const response = await fetch(url, {
        redirect: 'error', signal: AbortSignal.timeout(20_000),
        headers: { accept: 'image/*' },
    }).catch(() => { throw new Error('封面下载失败，请检查网络。'); });
    const extension = coverExtensions.get(response.headers.get('content-type')?.split(';')[0].trim().toLowerCase());
    if (!response.ok || !extension) {
        await response.body?.cancel();
        throw new Error(`歌曲封面请求未返回可用图片（HTTP ${response.status}）。`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length) throw new Error('歌曲封面为空。');
    return { extension, bytes };
}

async function publishSongFiles(file, destination, metadata) {
    const staged = [];
    const missingAssets = [];
    const audioExtension = extname(destination);
    const base = audioExtension ? destination.slice(0, -audioExtension.length) : destination;
    const temp = dirname(file);

    if (metadata) {
        if (metadata.lyrics) {
            const lyrics = join(temp, '.my-music.lrc');
            await writeFile(lyrics, metadata.lyrics.trimEnd() + '\n', { flag: 'wx' });
            staged.push({ file: lyrics, path: base + '.lrc', key: 'lyricsPath' });
        } else missingAssets.push('歌词');

        if (metadata.cover) {
            const { extension, bytes } = await fetchCover(metadata.cover);
            const cover = join(temp, '.my-music-cover');
            await writeFile(cover, bytes, { flag: 'wx' });
            staged.push({ file: cover, path: base + extension, key: 'coverPath' });
        } else missingAssets.push('封面');
    }

    const published = [];
    try {
        for (const asset of staged) {
            try {
                await link(asset.file, asset.path);
                published.push(asset.path);
            } catch (error) {
                if (error.code !== 'EEXIST') throw error;
                const [existing, downloaded] = await Promise.all([lstat(asset.path), readFile(asset.file)]);
                if (!existing.isFile() || existing.size !== downloaded.length
                    || !(await readFile(asset.path)).equals(downloaded)) {
                    throw new Error('本地已有内容不同的同名歌词或封面，请选择其他下载目录。');
                }
            }
        }
        await link(file, destination);
    } catch (error) {
        await Promise.all(published.map(path => rm(path, { force: true })));
        throw error;
    }
    return {
        ...Object.fromEntries(staged.map(asset => [asset.key, asset.path])),
        ...(missingAssets.length ? { missingAssets } : {}),
    };
}

module.exports = { publishSongFiles, songOutputDirectory };
