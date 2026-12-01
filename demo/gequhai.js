const { load } = require('cheerio');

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
    const coverValue = data?.mp3_cover;
    const cover = typeof coverValue === 'string' && coverValue.trim() && URL.canParse(coverValue, url)
        ? new URL(coverValue, url).href : undefined;
    const lyrics = ['#content-lrc2', '#content-lrc'].map(selector => {
        const element = $(selector).clone();
        element.find('br').replaceWith('\n');
        return element.text().trim();
    }).find(Boolean);
    const artist = typeof data?.mp3_author === 'string' ? data.mp3_author.trim() || undefined : undefined;
    const title = typeof data?.mp3_title === 'string' ? data.mp3_title.trim() || undefined : undefined;
    return { cover, lyrics, artist, title, mp3URL, flatURL };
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

module.exports = { getSongLinks, search };
