const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdtemp, readFile, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { Readable, Writable } = require('node:stream');
const { test } = require('node:test');
const { getAudioFiles, downloadShareAudio } = require('./quark');
const { createQuarkClient, downloadSongAudio, listSongAudio, resolveSongSource, search } = require('./main');
const { runInteractive } = require('./terminal');

const share = 'https://pan.quark.cn/s/demo123?pwd=1234';
const guestOrigin = 'https://drive-pc.quark.cn';
const shareDetailPath = '/1/clouddrive/share/sharepage/v2/detail';
const sharePagePath = '/1/clouddrive/share/sharepage/detail';

function fixture() {
    const calls = [];
    let saved = false;
    let directoryRead = 0;
    const track = { fid: 'b', filename: 'Track 2.flac', file_type: '1', size: 3, share_fid_token: 'file-grant' };
    const routes = {
        [shareDetailPath]: () => ({ token_info: { stoken: 'share-grant' }, detail_info: { list: [
            { fid: 'a', filename: 'Track 1.mp3', file_type: '1', size: 3 },
            { fid: 'dir', filename: 'Album', file_type: '0' },
        ] } }),
        [sharePagePath]: request => {
            assert.equal(request.url.searchParams.get('pdir_fid'), 'dir');
            assert.equal(request.url.searchParams.get('stoken'), 'share-grant');
            return { list: [track] };
        },
        '/open/v1/dir': () => ({ fid: 'destination' }),
        '/open/v1/file/list': () => ({
            file_list: saved ? [{
                ...track, fid: `~opaque-id-${++directoryRead}`, parent_fid: '~opaque-parent',
                full_path: [{ missing: true }], created_at: 100, updated_at: 101,
            }] : [],
            last_page: true,
        }),
        '/open/v1/share/saveas': ({ body }) => {
            assert.deepEqual(body, {
                pwd_id: 'demo123', stoken: 'share-grant', fid_list: ['b'],
                fid_token_list: ['file-grant'], to_pdir_fid: 'destination',
            });
            return { task_id: 'save-task' };
        },
        '/open/v1/task/query': ({ body }) => {
            assert.equal(body.task_id, 'save-task');
            saved = true;
            return { status: 2, save_as: { to_pdir_fid: 'destination' } };
        },
        '/open/v1/file/delete': ({ body }) => {
            assert.deepEqual(body, { action_type: 1, fid_list: ['~opaque-id-2'] });
            assert.equal(saved, true);
            saved = false;
            return undefined;
        },
        '/open/v1/file/get_download_url': ({ body }) => {
            assert.equal(body.fid, '~opaque-id-1');
            return { size: 3, download_url: 'https://download.quark.cn/audio' };
        },
    };
    const fetchImpl = async (target, options) => {
        const url = new URL(target);
        const request = { url, headers: new Headers(options.headers), body: options.body ? JSON.parse(options.body) : null };
        calls.push(request);
        if (url.host === 'download.quark.cn') {
            assert.match(request.headers.get('cookie'), /x_pan_access_token=fixture-access/);
            return new Response(null, { status: 302, headers: { location: 'https://fixture.invalid/signed-audio' } });
        }
        if (url.host === 'fixture.invalid') {
            assert.equal(request.headers.has('cookie'), false);
            return new Response('123');
        }
        if (url.origin === guestOrigin) {
            assert.equal(url.searchParams.get('access_token'), 'guest_placeholder');
            assert.equal(url.searchParams.get('pr'), 'ucpro');
            assert.equal(url.searchParams.get('fr'), 'third');
            assert.ok(url.searchParams.get('req_id'));
            for (const header of ['x-pan-client-id', 'x-pan-tm', 'x-pan-token', 'authorization', 'cookie']) {
                assert.equal(request.headers.has(header), false, header);
            }
            if (url.pathname === shareDetailPath) {
                assert.equal(options.method, 'POST');
                assert.deepEqual(request.body, {
                    pwd_id: 'demo123', passcode: '1234', page: 1, size: 50, fetch_total: 1, fetch_share: 1,
                });
            } else {
                assert.equal(url.pathname, sharePagePath);
                assert.equal(options.method, 'GET');
            }
            return Response.json({ status: 200, code: 0, data: routes[url.pathname](request) });
        }
        assert.equal(url.origin, 'https://open-api-drive.quark.cn');
        assert.equal(url.searchParams.get('access_token'), 'fixture-access');
        assert.equal(request.headers.get('x-pan-client-id'), 'fixture-app');
        const timestamp = request.headers.get('x-pan-tm');
        assert.equal(request.headers.get('x-pan-token'), createHash('sha256')
            .update(`${options.method}&${url.pathname}&${timestamp}&fixture-key`).digest('hex'));
        assert.ok(routes[url.pathname], url.pathname);
        return Response.json({ status: 0, data: routes[url.pathname](request) });
    };
    const client = createQuarkClient({
        clientId: 'fixture-app', signKey: 'fixture-key', accessToken: 'fixture-access', fetchImpl,
    });
    return { client, calls };
}

test('lists nested audio and requires a selection before writing into the drive', async () => {
    const { client, calls } = fixture();
    const audio = await getAudioFiles(share, { client });
    assert.deepEqual(audio, [
        { fid: 'a', filename: 'Track 1.mp3', path: 'Track 1.mp3', size: 3 },
        { fid: 'b', filename: 'Track 2.flac', path: 'Album/Track 2.flac', size: 3 },
    ]);
    await assert.rejects(downloadShareAudio(share, { client }), /找到 2/);
    assert.ok(calls.every(({ url }) => url.origin === guestOrigin));
});

test('transfers only the selected file, downloads by account FID, and reuses the transfer', async t => {
    const { client, calls } = fixture();
    const directory = await mkdtemp(join(tmpdir(), 'music-quark-test-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const [first, second] = await Promise.all([
        downloadShareAudio(share, { client, fid: 'b', output: join(directory, 'first') }),
        downloadShareAudio(share, { client, fid: 'b', output: join(directory, 'second') }),
    ]);
    assert.equal(await readFile(first.filePath, 'utf8'), '123');
    assert.equal(await readFile(second.filePath, 'utf8'), '123');
    assert.equal(calls.filter(({ url }) => url.pathname === '/open/v1/share/saveas').length, 1);
    assert.equal(calls.filter(({ url }) => url.pathname === '/open/v1/file/delete').length, 1);
    assert.ok([first, second].some(result => result.cleanup === 'deleted'));
    await assert.rejects(downloadShareAudio(share, { client, fid: 'b', output: join(directory, 'first') }), /已有同名/);
});

test('passes the FLAC share decoded from a song page to the HTTP client', async t => {
    const { client, calls } = fixture();
    t.mock.method(globalThis, 'fetch', async url => {
        assert.equal(url.href, 'https://www.gequhai.com/play/326');
        const flac = Buffer.from(share).toString('base64').replace(/H/g, '#').replace(/S/g, '%');
        return new Response(`<script>$(function () { window.mp3_extra_url2 = "${flac}"; });</script>`);
    });
    const files = await listSongAudio('/play/326', { client, format: 'flac' });
    assert.deepEqual(files.map(file => file.fid), ['a', 'b']);
    assert.equal(calls[0].body.pwd_id, 'demo123');
});

test('accepts documented root share entries and an immediate successful transfer', async t => {
    const paths = [];
    let saved = false;
    const entry = { fid: 'shared', filename: 'song.flac', size: 3, file_type: 1, share_fid_token: 'grant' };
    const client = createQuarkClient({
        clientId: 'test-app', signKey: 'test-sign', accessToken: 'test-token', deviceId: 'test-device',
        async fetchImpl(url, request) {
            paths.push(url.pathname);
            if (url.hostname === 'download.quark.cn') return new Response('123');
            if (url.pathname === shareDetailPath) {
                return Response.json({ status: 200, code: 0, data: { token_info: { stoken: 'share-token' }, list: [entry] } });
            }
            assert.equal(url.searchParams.get('device_id'), 'test-device');
            const body = JSON.parse(request.body);
            let data;
            switch (url.pathname) {
            case '/open/v1/dir':
                assert.equal(body.pdir_fid, '0');
                data = { fid: 'folder' };
                break;
            case '/open/v1/file/list':
                if (!saved) return Response.json({ status: 1, errno: 41004 });
                data = { file_list: [{ fid: 'saved', file_name: entry.filename, size: entry.size, file_type: 1 }], last_page: true };
                break;
            case '/open/v1/share/saveas':
                assert.deepEqual(body.fid_token_list, ['grant']);
                saved = true;
                data = { task_id: 'completed-task', status: 2, save_as: { to_pdir_fid: 'folder' } };
                break;
            case '/open/v1/file/delete':
                assert.deepEqual(body.fid_list, ['saved']);
                saved = false;
                return Response.json({ status: 0, errno: 0 });
            case '/open/v1/file/get_download_url':
                assert.equal(body.fid, 'saved');
                data = { download_url: 'https://download.quark.cn/audio', size: 3 };
                break;
            default:
                assert.fail('Unexpected route ' + url.pathname);
            }
            return Response.json({ status: 0, errno: 0, data });
        },
    });
    const output = await mkdtemp(join(tmpdir(), 'quark-reference-'));
    t.after(() => rm(output, { recursive: true, force: true }));
    const result = await downloadShareAudio(share, { client, output });
    assert.equal(await readFile(result.filePath, 'utf8'), '123');
    assert.ok(!paths.includes('/open/v1/task/query'));
});

test('reports a Quark business error returned with HTTP 400', async () => {
    const client = createQuarkClient({
        clientId: 'test-app', signKey: 'test-sign', accessToken: 'test-token',
        fetchImpl: async () => Response.json({
            status: 400, code: 41007, message: 'server detail with test-token',
        }, { status: 400 }),
    });
    await assert.rejects(getAudioFiles(share, { client }), error => {
        assert.equal(error.errno, 41007);
        assert.match(error.message, /分享不存在或已失效/);
        assert.match(error.message, /HTTP 400.*41007/);
        assert.doesNotMatch(error.message, /test-token/);
        return true;
    });
});

test('keeps the remote copy when cover download fails and leaves no partial local files', async t => {
    const { client, calls } = fixture();
    const directory = await mkdtemp(join(tmpdir(), 'quark-asset-failure-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    t.mock.method(globalThis, 'fetch', async () => new Response('not an image', { status: 403 }));
    await assert.rejects(downloadShareAudio(share, {
        client, output: directory, fid: 'b', metadata: { lyrics: '[00:00.00]歌词', cover: 'https://cover.example/image' },
    }), /封面/);
    assert.ok(calls.some(({ url }) => url.pathname === '/open/v1/share/saveas'));
    assert.ok(calls.every(({ url }) => url.pathname !== '/open/v1/file/delete'));
    for (const filename of ['Track 2.flac', 'Track 2.lrc']) {
        await assert.rejects(readFile(join(directory, filename)), { code: 'ENOENT' });
    }
});

test('searches a song and downloads the selected audio without opening its share page', async t => {
    const { client } = fixture();
    const directory = await mkdtemp(join(tmpdir(), 'quark-terminal-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    t.mock.method(globalThis, 'fetch', async url => {
        if (url.pathname === '/search') {
            assert.equal(url.searchParams.get('s'), '歌手');
            return new Response('<div class="card"><table><tbody><tr><td><a href="/play/326">示例歌</a></td></tr></tbody></table></div>');
        }
        if (url.hostname === 'cover.example') return new Response('fake-jpeg', { headers: { 'content-type': 'image/jpeg' } });
        assert.equal(url.pathname, '/play/326');
        const flac = Buffer.from(share).toString('base64');
        return new Response(`<div id="content-lrc2">[00:00.00]第一行<br>[00:01.00]第二行</div>
            <script>$(function () { window.mp3_cover = "https://cover.example/album";
                window.mp3_author = "示例/歌手"; window.mp3_title = "示例:歌曲";
                window.mp3_extra_url2 = "${flac}"; });</script>`);
    });
    let transcript = '';
    await runInteractive({
        browserMode: false,
        input: Readable.from([['2', '歌手', '1', 'flac', '2', directory, '0'].join('\n') + '\n']),
        output: new Writable({
            write(chunk, encoding, callback) {
                transcript += chunk;
                callback();
            },
        }),
        actions: {
            search,
            resolveSongSource,
            listSongAudio: (source, options) => listSongAudio(source, { ...options, client }),
            downloadSongAudio: (source, options) => downloadSongAudio(source, { ...options, client }),
            openBrowser: () => assert.fail('terminal download should not open the share page'),
        },
    });
    assert.match(transcript, /已下载.*Track 2\.flac/);
    const songDirectory = join(directory, '示例_歌手', '示例_歌曲');
    assert.equal(await readFile(join(songDirectory, 'Track 2.flac'), 'utf8'), '123');
    assert.equal(await readFile(join(songDirectory, 'Track 2.lrc'), 'utf8'), '[00:00.00]第一行\n[00:01.00]第二行\n');
    assert.equal(await readFile(join(songDirectory, 'Track 2.jpg'), 'utf8'), 'fake-jpeg');
    assert.match(transcript, /下载进度 100%/);
    assert.match(transcript, /已清理网盘转存副本/);
});
