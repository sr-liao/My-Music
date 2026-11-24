const { parseArgs } = require('node:util');
const { load } = require('cheerio');
const { createQuarkClient, downloadShareAudio, getAudioFiles, shareLink } = require('./quark');

const BASE_URL = 'https://www.gequhai.com';

async function fetchPage(url, referer = BASE_URL + '/') {
    const response = await fetch(url, {
        headers: {
            accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
            'accept-language': 'zh-CN,zh;q=0.9,en;q=0.8',
            'cache-control': 'max-age=0',
            priority: 'u=0, i',
            'upgrade-insecure-requests': '1',
            referer,
        },
        signal: AbortSignal.timeout(20_000),
    }).catch(error => {
        const code = error.cause?.code;
        throw new Error('歌曲海连接失败' + (code ? `（${code}）` : '。'));
    });
    if (!response.ok) throw new Error('歌曲海请求失败（HTTP ' + response.status + '）。');
    return response.text();
}

async function search(keywords) {
    const url = new URL('/search', BASE_URL);
    url.searchParams.set('s', keywords);
    const $ = load(await fetchPage(url));
    return $('.card table tbody a').map((_, el) => ({
        text: $(el).text().trim(),
        href: $(el).attr('href'),
    })).get();
}

function decodeLink(value) {
    if (typeof value !== 'string' || !value) return null;
    try {
        return atob(value.replace(/#/g, 'H').replace(/%/g, 'S')).trim();
    } catch {
        return null;
    }
}

async function getSongLinks(value) {
    const url = new URL(value, BASE_URL);
    if (url.origin !== BASE_URL || !/^\/play\/\d+\/?$/.test(url.pathname)) {
        throw new Error('请输入歌曲海播放页，例如 /play/326，或直接传入夸克分享链接。');
    }
    const $ = load(await fetchPage(url, BASE_URL + '/search'));
    const data = $('script').toArray().map(script => parseData($(script).text()))
        .find(item => item.mp3_extra_url || item.mp3_extra_url2);
    const mp3URL = decodeLink(data?.mp3_extra_url);
    const flatURL = decodeLink(data?.mp3_extra_url2);
    if (!mp3URL && !flatURL) throw new Error('歌曲海播放页没有返回下载链接。');
    return { cover: data?.mp3_cover, mp3URL, flatURL };
}

function parseData(html) {
    const result = {};

    // 提取 $(function () {...}); 内部内容
    const match = html.match(
        /\$\(\s*function\s*\(\s*\)\s*\{([\s\S]*?)\}\s*\);/
    );

    if (!match) return result;

    // 提取 window.xxx = xxx;
    const regex = /window\.(\w+)\s*=\s*(.*?);/g;

    for (const [, key, raw] of match[1].matchAll(regex)) {
        let value = raw.trim();

        if (/^(['"])([\s\S]*)\1$/.test(value)) {
            // 字符串
            value = value.slice(1, -1);
        } else if (value === 'true' || value === 'false') {
            // 布尔值
            value = value === 'true';
        } else if (value === 'null') {
            value = null;
        } else if (value !== '' && !isNaN(value)) {
            // 数字
            value = Number(value);
        }

        result[key] = value;
    }

    return result;
}

async function resolveQuarkShare(input, format) {
    if (format && !['mp3', 'flac'].includes(format)) throw new Error('格式只支持 mp3 或 flac。');
    const direct = shareLink(input);
    if (direct) return direct;
    const { mp3URL, flatURL } = await getSongLinks(input);
    const available = { mp3: shareLink(mp3URL), flac: shareLink(flatURL) };
    const selected = format ? available[format] : available.mp3 ?? available.flac;
    if (!selected) throw new Error('歌曲海没有为所选格式提供夸克网盘分享链接。');
    return selected;
}

async function listSongAudio(input, options = {}) {
    return getAudioFiles(await resolveQuarkShare(input, options.format), options);
}

async function downloadSongAudio(input, options = {}) {
    return downloadShareAudio(await resolveQuarkShare(input, options.format), options);
}

const help = `用法: node demo/main.js [播放页或夸克分享链接] [选项]

默认读取歌曲海 /play/326 并输出它的下载链接。
--list                列出夸克分享中的音频与 FID
--download            转存选中的音频并下载到本地
--fid <FID>           分享有多个音频时指定其中一首
--format <mp3|flac>   从歌曲海选择对应的分享入口
--passcode <提取码>   为分享指定提取码
--output <目录>       本地下载目录，默认 ./downloads
--help                显示帮助`;

async function main(args = process.argv.slice(2)) {
    const { values, positionals } = parseArgs({
        args,
        allowPositionals: true,
        options: {
            list: { type: 'boolean' }, download: { type: 'boolean' },
            fid: { type: 'string' }, format: { type: 'string' },
            passcode: { type: 'string' }, output: { type: 'string' }, help: { type: 'boolean' },
        },
    });
    if (values.help) {
        console.log(help);
        return;
    }
    if (positionals.length > 1 || (values.list && values.download)) {
        throw new Error('请传入一个链接，并指定一种操作。');
    }
    const input = positionals[0] ?? '/play/326';
    if (values.list) {
        const files = await listSongAudio(input, values);
        if (!files.length) console.log('分享里没有找到音频文件。');
        else console.table(files.map(({ fid, path, size }) => ({ fid, path, size })));
    } else if (values.download) {
        const result = await downloadSongAudio(input, values);
        console.log('已下载：' + result.filePath);
    } else if (shareLink(input)) {
        console.log('使用 --list 查看分享中的音频，或使用 --download 下载。');
    } else {
        console.log(JSON.stringify(await getSongLinks(input), null, 2));
    }
}

if (require.main === module) {
    main().catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = { createQuarkClient, downloadSongAudio, getSongLinks, listSongAudio, search };
