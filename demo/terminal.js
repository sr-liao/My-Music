const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const { clearLine, createInterface } = require('node:readline');
const { shareLink } = require('./quark');
const { isBaiduQrCodeUrl } = require('./baidu-auth');

const quarkWeb = 'https://pan.quark.cn/';
const exec = promisify(execFile);

async function openDriveWeb(value) {
    const url = new URL(value);
    const isQuark = url.origin === new URL(quarkWeb).origin;
    const isBaiduAuthorization = isBaiduQrCodeUrl(url);
    if ((!isQuark && !isBaiduAuthorization) || url.username || url.password) {
        throw new Error('网盘网页地址无效。');
    }
    const opener = process.platform === 'win32' ? ['rundll32.exe', 'url.dll,FileProtocolHandler']
        : process.platform === 'darwin' ? ['open'] : ['xdg-open'];
    await exec(opener[0], [...opener.slice(1), url.href], { timeout: 8000, windowsHide: true });
}

function display(value) {
    return String(value).replace(/[\x00-\x1f\x7f]/g, ' ');
}

function formatMiB(bytes) {
    return (bytes / 1048576).toFixed(2);
}

async function runInteractive({ actions, browserMode, input = process.stdin, output = process.stdout }) {
    const terminal = Boolean(input.isTTY && output.isTTY);
    const reader = createInterface({ input, output, terminal, crlfDelay: Infinity });
    const lines = reader[Symbol.asyncIterator]();
    const loginCancellation = new AbortController();
    const canAuthorize = !browserMode && 'authorizeQuark' in actions;
    const canAuthorizeBaidu = 'authorizeBaidu' in actions;
    let finished = false;
    reader.on('SIGINT', () => {
        finished = true;
        loginCancellation.abort();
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
            await (actions.openBrowser ?? openDriveWeb)(url);
        } catch {
            print('请在浏览器中打开 ' + display(url));
        }
        print(instruction);
    }

    async function download(source) {
        const direct = shareLink(source);
        let url = direct;
        let metadata;
        if (!url) {
            const format = await pickFormat();
            if (format === null) return;
            ({ url, metadata } = await actions.resolveSongSource(source, format || undefined));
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

        print('夸克分享链接： ' + display(url));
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
        let lastUpdate = -Infinity;
        let inlineProgress = false;
        const onProgress = ({ transferred, total }) => {
            const now = Date.now();
            if (now - lastUpdate < 500 && !(total && transferred >= total)) return;
            lastUpdate = now;
            const received = formatMiB(transferred) + ' MiB';
            const text = total ? `${Math.min(100, Math.floor(transferred * 100 / total))}% (${received} / ${formatMiB(total)} MiB)`
                : received;
            if (terminal) {
                inlineProgress = true;
                output.write('\r下载进度 ' + text);
            } else {
                print('下载进度 ' + text);
            }
        };
        let result;
        try {
            result = await actions.downloadSongAudio(url, {
                fid: file.fid, output: directory || undefined, passcode, metadata, onProgress,
            });
        } finally {
            if (inlineProgress) print();
        }
        print('已下载 ' + display(result.filePath));
        if (result.lyricsPath) print('歌词 ' + display(result.lyricsPath));
        if (result.coverPath) print('封面 ' + display(result.coverPath));
        if (result.missingAssets?.length) print('歌曲页未提供' + result.missingAssets.join('、') + '。');
        if (!metadata) print('当前输入只有分享链接，未提供歌曲页的歌词和封面。');
        if (result.cleanup === 'deleted') print('已清理网盘转存副本。');
        if (result.cleanupWarning) print(display(result.cleanupWarning));
        if (actions.uploadToBaidu) {
            print('正在上传到百度网盘…');
            let uploadProgressInline = false;
            const finishUploadProgress = () => {
                if (uploadProgressInline) print();
                uploadProgressInline = false;
            };
            try {
                const uploaded = await actions.uploadToBaidu(result, {
                    output: directory || undefined,
                    onProgress: ({ index, count, transferred, total, done }) => {
                        const percent = done ? 100 : Math.min(99, Math.floor(transferred * 100 / total));
                        const filled = Math.floor(percent / 10);
                        const bar = '='.repeat(filled) + '.'.repeat(10 - filled);
                        const text = `百度网盘上传进度 ${index}/${count} [${bar}] ${percent}% (${formatMiB(transferred)} / ${formatMiB(total)} MiB)`;
                        if (terminal) {
                            output.write('\r');
                            clearLine(output, 0);
                            output.write(text);
                            uploadProgressInline = true;
                        } else {
                            print(text);
                        }
                    },
                    onFile: ({ name, completed, total }) => {
                        finishUploadProgress();
                        print(`百度网盘上传 ${completed}/${total} ${display(name)}`);
                    },
                });
                finishUploadProgress();
                print('已上传到百度网盘 ' + display(uploaded.directory));
            } catch (error) {
                finishUploadProgress();
                print('百度网盘上传未完成，本地文件已保存。' + display(error.message));
            }
        }
    }

    try {
        while (!finished) {
            print([
                'My Music · 下载演示',
                canAuthorize ? '1. 登录夸克网盘' : '1. 登录夸克网盘（网页版）',
                '2. 搜索歌曲',
                '3. 粘贴链接',
                ...(canAuthorizeBaidu ? ['4. 授权百度网盘'] : []),
                '0. 退出',
            ].join('\n'));
            const choice = await ask('请选择：');
            if (choice === '0' || choice === null) break;
            try {
                if (choice === '1') {
                    if (canAuthorize) {
                        const account = await actions.authorizeQuark({
                            signal: loginCancellation.signal,
                            onAuthorizeUrl: url => openWeb(url, '请在夸克授权页确认授权，完成后返回终端。'),
                        });
                        print('夸克授权成功' + (account.nickname ? '，当前账号 ' + display(account.nickname) : '。'));
                    } else {
                        await openWeb(quarkWeb, '请在夸克网盘官网扫码或登录。');
                    }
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
                } else if (choice === '4' && canAuthorizeBaidu) {
                    const account = await actions.authorizeBaidu({
                        signal: loginCancellation.signal,
                        onDeviceCode: ({ qrCodeUrl }) => openWeb(
                            qrCodeUrl, '请用手机扫描二维码并在百度页面确认授权。终端将自动等待结果。',
                        ),
                    });
                    print('百度网盘授权成功，上传目录 ' + display(account.directory));
                } else {
                    print(`请输入 0 到 ${canAuthorizeBaidu ? 4 : 3} 之间的编号。`);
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
