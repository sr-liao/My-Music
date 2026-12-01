const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdir, mkdtemp, rm, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { createBaiduUploader } = require('./baidu');

const partSize = 4 * 1024 * 1024;
const digest = bytes => createHash('md5').update(bytes).digest('hex');

test('uploads a song bundle in 4 MiB slices and preserves the artist and song directories', async t => {
    const output = await mkdtemp(join(tmpdir(), 'my-music-baidu-'));
    t.after(() => rm(output, { recursive: true, force: true }));
    const songDirectory = join(output, '歌手', '歌曲');
    await mkdir(songDirectory, { recursive: true });
    const filePath = join(songDirectory, '歌曲.flac');
    const lyricsPath = join(songDirectory, '歌曲.lrc');
    const coverPath = join(songDirectory, '歌曲.jpg');
    const audio = Buffer.alloc(partSize + 17, 0x61);
    const lyrics = Buffer.from('[00:01.00]测试\n');
    const cover = Buffer.from('cover-bytes');
    await Promise.all([writeFile(filePath, audio), writeFile(lyricsPath, lyrics), writeFile(coverPath, cover)]);
    const root = '/apps/My-Music';
    const dest = root + '/歌手/歌曲';
    const expected = new Map([[dest + '/歌曲.flac', audio], [dest + '/歌曲.lrc', lyrics], [dest + '/歌曲.jpg', cover]]);
    const dirs = [];
    const uploaded = [];
    const created = [];
    const noticed = [];
    const progress = [];
    const attempts = [];
    const fetchImpl = async (url, request) => {
        assert.equal(url.searchParams.get('access_token'), 'fixture-token');
        assert.equal(request.redirect, 'error');
        const command = url.searchParams.get('method');
        if (command === 'upload') {
            assert.equal(url.href.split('?')[0], 'https://d.pcs.baidu.com/rest/2.0/pcs/superfile2');
            assert.equal(url.searchParams.get('type'), 'tmpfile');
            const remote = url.searchParams.get('path');
            const index = Number(url.searchParams.get('partseq'));
            assert.equal(url.searchParams.get('uploadid'), 'id:' + remote);
            const chunk = Buffer.from(await request.body.get('file').arrayBuffer());
            assert.deepEqual(chunk, expected.get(remote).subarray(index * partSize, (index + 1) * partSize));
            attempts.push([remote, index]);
            if (attempts.length === 1) return new Response('upstream error', { status: 500 });
            uploaded.push([remote, index]);
            return Response.json({ md5: digest(chunk) });
        }
        assert.equal(url.origin, 'https://pan.baidu.com');
        const body = request.body;
        const path = body.get('path');
        assert.equal(body.get('rtype'), '0');
        if (body.get('isdir') === '1') {
            assert.equal(command, 'create');
            dirs.push(path);
            return Response.json({ errno: 0, path });
        }
        const content = expected.get(path);
        const hashes = content.length > partSize
            ? [digest(content.subarray(0, partSize)), digest(content.subarray(partSize))]
            : [digest(content)];
        assert.equal(Number(body.get('size')), content.length);
        assert.deepEqual(JSON.parse(body.get('block_list')), hashes);
        if (command === 'precreate') {
            if (path.endsWith('.jpg')) return Response.json({ errno: 0, return_type: 2 });
            return Response.json({ errno: 0, return_type: 1, uploadid: 'id:' + path, block_list: hashes.map((_, index) => index) });
        }
        assert.equal(command, 'create');
        assert.equal(body.get('uploadid'), 'id:' + path);
        created.push(path);
        return Response.json({ errno: 0, path, size: content.length });
    };
    const upload = createBaiduUploader({ accessToken: 'fixture-token', remoteRoot: root, fetchImpl });
    const result = await upload({ filePath, lyricsPath, coverPath }, {
        output, onFile: event => noticed.push(event),
        onProgress: event => progress.push({ ...event, savedFiles: created.length }),
    });
    assert.deepEqual(dirs, [root + '/歌手', dest]);
    assert.deepEqual(attempts, [[dest + '/歌曲.flac', 0], ...uploaded]);
    assert.deepEqual(uploaded, [[dest + '/歌曲.flac', 0], [dest + '/歌曲.flac', 1], [dest + '/歌曲.lrc', 0]]);
    assert.deepEqual(created, [dest + '/歌曲.flac', dest + '/歌曲.lrc']);
    assert.deepEqual(result, { directory: dest, files: [...expected.keys()] });
    assert.deepEqual(noticed.map(event => event.completed), [1, 2, 3]);
    assert.deepEqual(progress.map(event => [event.index, event.count, event.transferred, event.total, event.done, event.savedFiles]), [
        [1, 3, 0, audio.length, false, 0],
        [1, 3, partSize, audio.length, false, 0],
        [1, 3, audio.length, audio.length, false, 0],
        [1, 3, audio.length, audio.length, true, 1],
        [2, 3, 0, lyrics.length, false, 1],
        [2, 3, lyrics.length, lyrics.length, false, 1],
        [2, 3, lyrics.length, lyrics.length, true, 2],
        [3, 3, 0, cover.length, false, 2],
        [3, 3, cover.length, cover.length, true, 2],
    ]);
});

test('checks the remote checksum before reusing an existing song file', async t => {
    const output = await mkdtemp(join(tmpdir(), 'my-music-baidu-conflict-'));
    t.after(() => rm(output, { recursive: true, force: true }));
    const filePath = join(output, '歌曲.mp3');
    await writeFile(filePath, 'audio');
    const remotePath = '/apps/My-Music/歌曲.mp3';
    let remoteMd5 = digest('audio');
    const commands = [];
    const upload = createBaiduUploader({
        accessToken: 'fixture-token', remoteRoot: '/apps/My-Music',
        async fetchImpl(url, request) {
            const method = url.searchParams.get('method');
            commands.push(method);
            if (method === 'precreate') {
                assert.equal(request.body.get('rtype'), '0');
                return Response.json({ errno: -8 });
            }
            assert.equal(method, 'list');
            assert.equal(url.searchParams.get('dir'), '/apps/My-Music');
            return Response.json({ errno: 0, list: [{ path: remotePath, isdir: 0, size: 5, md5: remoteMd5 }] });
        },
    });
    assert.deepEqual((await upload({ filePath }, { output })).files, [remotePath]);
    remoteMd5 = digest('other');
    await assert.rejects(upload({ filePath }, { output }), /同名文件.*内容一致/);
    assert.deepEqual(commands, ['precreate', 'list', 'precreate', 'list']);
});
