const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdtemp, readFile, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { getAudioFiles, downloadShareAudio } = require('./quark');
const { createQuarkClient, listSongAudio } = require('./main');

const share = 'https://pan.quark.cn/s/demo123?pwd=1234';

function fixture() {
    const calls = [];
    let saved = false;
    const track = { fid: 'b', filename: 'Track 2.flac', file_type: '1', size: 3, share_fid_token: 'file-grant' };
    const routes = {
        '/open/v1/share/detail': () => ({ token_info: { stoken: 'share-grant' }, detail_info: { list: [
            { fid: 'a', filename: 'Track 1.mp3', file_type: '1', size: 3 },
            { fid: 'dir', filename: 'Album', file_type: '0' },
        ] } }),
        '/open/v1/share/page_detail': request => {
            assert.equal(request.url.searchParams.get('pdir_fid'), 'dir');
            assert.equal(request.url.searchParams.get('stoken'), 'share-grant');
            return { list: [track] };
        },
        '/open/v1/dir': () => ({ fid: 'destination' }),
        '/open/v1/file/list': () => ({ file_list: saved ? [{ ...track, fid: 'account-fid' }] : [], last_page: true }),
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
        '/open/v1/file/get_download_url': ({ body }) => {
            assert.equal(body.fid, 'account-fid');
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
        assert.equal(url.origin, 'https://open-api-drive.quark.cn');
        assert.equal(url.searchParams.get('access_token'), 'fixture-access');
        assert.equal(request.headers.get('x-pan-client-id'), 'fixture-app');
        const timestamp = request.headers.get('x-pan-tm');
        assert.equal(request.headers.get('x-pan-token'), createHash('sha256')
            .update(`${options.method}&${url.pathname}&${timestamp}&fixture-key`).digest('hex'));
        if (url.pathname === '/open/v1/share/detail') assert.equal(request.body.passcode, '1234');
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
    assert.ok(calls.every(({ url }) => url.pathname.startsWith('/open/v1/share/')
        && url.pathname !== '/open/v1/share/saveas'));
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
