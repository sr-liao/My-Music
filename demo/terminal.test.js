const assert = require('node:assert/strict');
const { Readable, Writable } = require('node:stream');
const { test } = require('node:test');
const { runInteractive } = require('./terminal');

async function session(lines, actions, browserMode = false) {
    let transcript = '';
    const input = Readable.from([lines.join('\n') + '\n']);
    const output = new Writable({
        write(chunk, encoding, callback) {
            transcript += chunk.toString();
            callback();
        },
    });
    await runInteractive({ input, output, actions, browserMode });
    return transcript;
}

test('starting and exiting displays a menu without resolving any download links', async () => {
    const actions = new Proxy({}, { get: () => assert.fail('startup triggered an operation') });
    const transcript = await session(['0'], actions);
    assert.match(transcript, /搜索歌曲/);
    assert.match(transcript, /粘贴链接/);
    assert.doesNotMatch(transcript, /\/play\/326/);
});

test('prompts for login, song, format, audio, and output directory', async () => {
    const calls = [];
    const share = 'https://pan.quark.cn/s/example';
    const actions = {
        openBrowser: async url => { calls.push(['open', url]); },
        search: async keyword => {
            calls.push(['search', keyword]);
            return [{ text: '彩虹', href: '/play/101' }, { text: '晴天', href: '/play/102' }];
        },
        resolveSongSource: async (source, format) => {
            calls.push(['resolve', source, format]);
            return { url: share };
        },
        listSongAudio: async url => {
            calls.push(['list', url]);
            return [{ fid: 'one', path: '晴天.mp3' }, { fid: 'two', path: '晴天.flac' }];
        },
        downloadSongAudio: async (url, options) => {
            const { onProgress, ...downloadOptions } = options;
            calls.push(['download', url, downloadOptions]);
            onProgress({ transferred: 3, total: 3 });
            return { filePath: '/tmp/audio/晴天.flac', cleanup: 'deleted' };
        },
    };
    const transcript = await session(['1', '2', '周杰伦', '2', 'flac', '2', '/tmp/audio', '0'], actions);
    assert.deepEqual(calls, [['open', 'https://pan.quark.cn/'], ['search', '周杰伦'], ['resolve', '/play/102', 'flac'],
        ['list', share], ['download', share, { fid: 'two', output: '/tmp/audio', passcode: undefined, metadata: undefined }]]);
    assert.match(transcript, /下载进度 100%/);
    assert.match(transcript, /已下载.*晴天\.flac/);
    assert.match(transcript, /已清理网盘转存副本/);
});

test('prints the resolved share link before a failed API request', async () => {
    const transcript = await session(['2', '晴天', '1', '', '0'], {
        search: async () => [{ text: '晴天', href: '/play/102' }],
        resolveSongSource: async () => ({ url: 'https://pan.quark.cn/s/example' }),
        listSongAudio: async () => { throw new Error('夸克 /open/v1/share/detail 请求失败（HTTP 400）。'); },
    });
    assert.match(transcript, /夸克分享链接： https:\/\/pan\.quark\.cn\/s\/example\n正在读取分享中的音频…\n夸克 .*HTTP 400/);
});

test('a pasted share with a passcode can be listed and cancelled before a download', async () => {
    const share = 'https://pan.quark.cn/s/example';
    const transcript = await session(['3', share, 'abcd', '0', '0'], {
        listSongAudio: async (source, options) => {
            assert.equal(source, share);
            assert.equal(options.passcode, 'abcd');
            return [{ fid: 'one', path: 'audio.mp3' }];
        },
        downloadSongAudio: () => assert.fail('cancelling should not start a download'),
    });
    assert.match(transcript, /audio\.mp3/);
});

test('runs the Baidu upload after local download and reports a partial upload separately', async () => {
    let downloaded = false;
    const share = 'https://pan.quark.cn/s/example?pwd=test';
    const files = {
        filePath: '/music/歌手/歌曲/歌曲.mp3',
        lyricsPath: '/music/歌手/歌曲/歌曲.lrc',
        coverPath: '/music/歌手/歌曲/歌曲.jpg',
    };
    const transcript = await session(['3', share, '1', '/music', '0'], {
        listSongAudio: async () => [{ fid: 'one', path: '歌曲.mp3' }],
        downloadSongAudio: async () => {
            downloaded = true;
            return files;
        },
        uploadToBaidu: async (result, { output, onFile, onProgress }) => {
            assert.equal(downloaded, true);
            assert.deepEqual(result, files);
            assert.equal(output, '/music');
            onProgress?.({ index: 1, count: 3, transferred: 0, total: 8 * 1048576, done: false });
            onProgress?.({ index: 1, count: 3, transferred: 4 * 1048576, total: 8 * 1048576, done: false });
            onProgress?.({ index: 1, count: 3, transferred: 8 * 1048576, total: 8 * 1048576, done: false });
            onProgress?.({ index: 1, count: 3, transferred: 8 * 1048576, total: 8 * 1048576, done: true });
            onFile({ name: '歌曲.mp3', completed: 1, total: 3 });
            onProgress?.({ index: 2, count: 3, transferred: 5, total: 5, done: false });
            throw new Error('上传中断。');
        },
    });
    assert.match(transcript, /已下载 .*歌曲\.mp3[\s\S]*正在上传到百度网盘/);
    assert.match(transcript, /百度网盘上传进度 1\/3 \[=+\.+\] 50% \(4\.00 \/ 8\.00 MiB\)/);
    assert.match(transcript, /百度网盘上传进度 1\/3 \[=+\] 100%/);
    assert.doesNotMatch(transcript, /百度网盘上传进度 2\/3 .*100%/);
    assert.match(transcript, /百度网盘上传 1\/3 歌曲\.mp3/);
    assert.match(transcript, /百度网盘上传未完成，本地文件已保存。上传中断/);
});

test('the Baidu authorization menu opens the official QR code for scanning', async () => {
    const url = 'https://openapi.baidu.com/device/qrcode/fixture/scan';
    const opened = [];
    const transcript = await session(['4', '0'], {
        async authorizeBaidu({ onDeviceCode, signal }) {
            assert.equal(signal.aborted, false);
            await onDeviceCode({ qrCodeUrl: url });
            return { directory: '/apps/My-Music' };
        },
        openBrowser: async value => opened.push(value),
    }, true);
    assert.deepEqual(opened, [url]);
    assert.match(transcript, /4\. 授权百度网盘/);
    assert.match(transcript, /扫码二维码|扫描二维码/);
    assert.doesNotMatch(transcript, /用户码/);
    assert.match(transcript, /百度网盘授权成功，上传目录 \/apps\/My-Music/);
});

test('standalone login and share download open Quark Web without calling the Agent login', async () => {
    const opened = [];
    const share = 'https://pan.quark.cn/s/example';
    const transcript = await session(['1', '3', share, 'abcd', '0'], {
        openBrowser: async url => { opened.push(url); },
        authorizeQuark: () => assert.fail('standalone login should stay on Quark Web'),
        listSongAudio: () => assert.fail('standalone share listing belongs to Quark Web'),
    }, true);
    assert.deepEqual(opened, ['https://pan.quark.cn/', share + '?pwd=abcd']);
    assert.match(transcript, /在夸克网页中选择文件并下载/);
    assert.doesNotMatch(transcript, /授权成功|已下载/);
});

test('the login menu completes application authorization before listing audio', async () => {
    const share = 'https://pan.quark.cn/s/example';
    let authorized = false;
    const transcript = await session(['1', '3', share, '', '0'], {
        authorizeQuark: async ({ onAuthorizeUrl }) => {
            await onAuthorizeUrl('https://pan.quark.cn/open/v1/oauth/authorize');
            authorized = true;
            return { nickname: '测试账号' };
        },
        openBrowser: async () => { throw new Error('browser unavailable'); },
        listSongAudio: async () => {
            assert.equal(authorized, true);
            return [];
        },
    });
    assert.match(transcript, /请在浏览器中打开 https:\/\/pan.quark.cn\/open\/v1\/oauth\/authorize/);
    assert.match(transcript, /授权成功.*测试账号/);
});
