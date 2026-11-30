const { runInteractive } = require('./terminal');
const { getSongLinks, search } = require('./gequhai');
const { createQuarkClient, downloadShareAudio, getAudioFiles, shareLink } = require('./quark');
const { createOfficialQuarkClient } = require('./quark-cli');

const officialQuark = createOfficialQuarkClient();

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

function hasHttpCredentials() {
    return ['QUARK_CLIENT_ID', 'QUARK_SIGN_KEY', 'QUARK_ACCESS_TOKEN']
        .every(name => Boolean(process.env[name]));
}

function selectQuarkClient(options) {
    if (options.client) return options.client;
    return options.http || hasHttpCredentials() ? createQuarkClient() : officialQuark;
}

async function authorizeQuark() {
    return officialQuark.authorize();
}

async function listSongAudio(input, options = {}) {
    const url = await resolveQuarkShare(input, options.format);
    const client = selectQuarkClient(options);
    return typeof client.list === 'function' ? client.list(url, options) : getAudioFiles(url, { ...options, client });
}

async function downloadSongAudio(input, options = {}) {
    const url = await resolveQuarkShare(input, options.format);
    const client = selectQuarkClient(options);
    return typeof client.list === 'function'
        ? client.download(url, options) : downloadShareAudio(url, { ...options, client });
}

if (require.main === module) {
    runInteractive({
        actions: { downloadSongAudio, listSongAudio, resolveQuarkShare, search },
        browserMode: !hasHttpCredentials(),
    }).catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = { authorizeQuark, createOfficialQuarkClient, createQuarkClient, downloadSongAudio, getSongLinks, listSongAudio, search };
