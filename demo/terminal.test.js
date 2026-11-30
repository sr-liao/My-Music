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
        resolveQuarkShare: async (source, format) => {
            calls.push(['resolve', source, format]);
            return share;
        },
        listSongAudio: async url => {
            calls.push(['list', url]);
            return [{ fid: 'one', path: '晴天.mp3' }, { fid: 'two', path: '晴天.flac' }];
        },
        downloadSongAudio: async (url, options) => {
            calls.push(['download', url, options]);
            return { filePath: '/tmp/audio/晴天.flac' };
        },
    };
    const transcript = await session(['1', '2', '周杰伦', '2', 'flac', '2', '/tmp/audio', '0'], actions);
    assert.deepEqual(calls, [['open', 'https://pan.quark.cn/'], ['search', '周杰伦'], ['resolve', '/play/102', 'flac'],
        ['list', share], ['download', share, { fid: 'two', output: '/tmp/audio', passcode: undefined }]]);
    assert.match(transcript, /已下载.*晴天\.flac/);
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
