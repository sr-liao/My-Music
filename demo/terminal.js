const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { createInterface } = require('node:readline');
const { shareLink } = require('./quark');

const quarkWeb = 'https://pan.quark.cn/';
const exec = promisify(execFile);

async function openQuarkWeb(value) {
    const url = new URL(value);
    if (url.origin !== new URL(quarkWeb).origin || url.username || url.password) {
        throw new Error('请输入夸克网盘官网或分享地址。');
    }
    const opener = process.platform === 'win32' ? ['rundll32.exe', 'url.dll,FileProtocolHandler']
        : process.platform === 'darwin' ? ['open'] : ['xdg-open'];
    await exec(opener[0], [...opener.slice(1), url.href], { timeout: 8000, windowsHide: true });
}

const menu = [
    'My Music · 下载演示',
    '1. 登录夸克网盘（网页版）',
    '2. 搜索歌曲',
    '3. 粘贴链接',
    '0. 退出',
];

function display(value) {
    return String(value).replace(/[\x00-\x1f\x7f]/g, ' ');
}

async function runInteractive({ actions, browserMode, input = process.stdin, output = process.stdout }) {
    const terminal = Boolean(input.isTTY && output.isTTY);
    const reader = createInterface({ input, output, terminal, crlfDelay: Infinity });
    const lines = reader[Symbol.asyncIterator]();
    let finished = false;
    reader.on('SIGINT', () => {
        finished = true;
        reader.close();
    });

    function print(text = '') {
        output.write(text + '\n');
    }

    async function ask(prompt) {
        if (finished) return null;
        if (terminal) {
            reader.setPrompt(prompt);
            reader.prompt();
        } else {
            output.write(prompt);
        }
        const { done, value } = await lines.next();
        if (done || finished) {
            finished = true;
            return null;
        }
        return value.trim();
    }

    async function choose(items, label, prompt) {
        items.forEach((item, index) => print(`${index + 1}. ${display(label(item))}`));
        print('0. 返回');
        for (;;) {
            const answer = await ask(prompt);
            if (answer === null || answer === '0') return null;
            if (!answer && items.length === 1) return items[0];
            const index = Number(answer) - 1;
            if (/^\d+$/.test(answer) && index >= 0 && index < items.length) return items[index];
            print('请输入列表中的编号。');
        }
    }

    async function pickFormat() {
        for (;;) {
            const answer = await ask('音质格式（mp3/flac，回车自动，0 返回）：');
            if (answer === null || answer === '0') return null;
            if (!answer || /^(mp3|flac)$/i.test(answer)) return answer.toLowerCase();
            print('请输入 mp3 或 flac。');
        }
    }

    async function openWeb(url, instruction) {
        try {
            await (actions.openBrowser ?? openQuarkWeb)(url);
            print(instruction);
        } catch {
            print('请在浏览器中打开 ' + display(url));
            print(instruction);
        }
    }

    async function download(source) {
        const direct = shareLink(source);
        let url = direct;
        if (!url) {
            const format = await pickFormat();
            if (format === null) return;
            url = await actions.resolveQuarkShare(source, format || undefined);
        }

        let passcode;
        if (direct && !new URL(url).searchParams.get('pwd')) {
            const answer = await ask('提取码（没有就按回车）：');
            if (answer === null) return;
            passcode = answer || undefined;
        }

        if (browserMode) {
            const webUrl = new URL(url);
            if (passcode) webUrl.searchParams.set('pwd', passcode);
            await openWeb(webUrl.href, '在夸克网页中选择文件并下载。');
            return;
        }

        print('正在读取分享中的音频…');
        const files = await actions.listSongAudio(url, { passcode });
        if (!files.length) {
            print('分享里没有找到音频文件。');
            return;
        }
        const file = await choose(files, entry => entry.path, '选择音频编号：');
        if (!file) return;
        const directory = await ask('保存目录（回车使用 ./downloads）：');
        if (directory === null) return;

        print('正在转存并下载…');
        const result = await actions.downloadSongAudio(url, {
            fid: file.fid,
            output: directory || undefined,
            passcode,
        });
        print('已下载 ' + display(result.filePath));
    }

    try {
        while (!finished) {
            print(menu.join('\n'));
            const choice = await ask('请选择：');
            if (choice === '0' || choice === null) break;
            try {
                if (choice === '1') {
                    await openWeb(quarkWeb, '请在夸克网盘官网扫码或登录。');
                } else if (choice === '2') {
                    const keyword = await ask('输入歌名或歌手（回车返回）：');
                    if (!keyword) continue;
                    print('正在搜索…');
                    const songs = await actions.search(keyword);
                    if (!songs.length) {
                        print('没有找到匹配的歌曲。');
                        continue;
                    }
                    const song = await choose(songs, item => item.text, '选择歌曲编号：');
                    if (song) await download(song.href);
                } else if (choice === '3') {
                    const source = await ask('粘贴歌曲海播放页或夸克分享链接（回车返回）：');
                    if (source) await download(source);
                } else {
                    print('请输入 0 到 3 之间的编号。');
                }
            } catch (error) {
                print(display(error.message));
            }
            print();
        }
    } finally {
        reader.close();
    }
}

module.exports = { runInteractive };
