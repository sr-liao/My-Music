const { join } = require('node:path');
const { runInteractive } = require('./terminal');
const { getSongLinks, search } = require('./gequhai');
const { createQuarkClient, downloadShareAudio, getAudioFiles, shareLink } = require('./quark');
const { createOfficialQuarkClient } = require('./quark-cli');
const { createQuarkAuthorization } = require('./quark-auth');
const { createBaiduUploader } = require('./baidu');
const { createBaiduAuthorization } = require('./baidu-auth');

const officialQuark = createOfficialQuarkClient();
let applicationAuth;
let applicationClient;
let baiduAuthorization;

async function resolveSongSource(input, format) {
    if (format && !['mp3', 'flac'].includes(format)) throw new Error('格式只支持 mp3 或 flac。');
    const direct = shareLink(input);
    if (direct) return { url: direct };
    const { mp3URL, flatURL, cover, lyrics, artist, title } = await getSongLinks(input);
    const available = { mp3: shareLink(mp3URL), flac: shareLink(flatURL) };
    const selected = format ? available[format] : available.mp3 ?? available.flac;
    if (!selected) throw new Error('歌曲海没有为所选格式提供夸克网盘分享链接。');
    return { url: selected, metadata: { cover, lyrics, artist, title } };
}

function hasHttpCredentials() {
    return ['QUARK_CLIENT_ID', 'QUARK_SIGN_KEY', 'QUARK_ACCESS_TOKEN']
        .every(name => Boolean(process.env[name]));
}

function hasAgentCredentials() {
    return ['QUARK_CLIENT_ID', 'QUARK_SIGN_KEY', 'QUARK_AGENT_ID']
        .every(name => Boolean(process.env[name]));
}

function getApplicationAuth() {
    return applicationAuth ??= createQuarkAuthorization();
}

function selectQuarkClient(options) {
    if (options.client) return options.client;
    if (hasAgentCredentials()) {
        return applicationClient ??= createQuarkClient({ getSession: getApplicationAuth().getSession });
    }
    return options.http || hasHttpCredentials() ? createQuarkClient() : officialQuark;
}

async function authorizeQuark(options) {
    if (hasAgentCredentials()) return getApplicationAuth().authorize(options);
    if (hasHttpCredentials()) {
        const { user_id: userId, nickname } = await createQuarkClient().api.getUserInfo({ signal: options?.signal });
        if (typeof userId !== 'string' || !userId) throw new Error('夸克未返回有效的账号信息。');
        return { userId, nickname: typeof nickname === 'string' ? nickname : undefined };
    }
    return officialQuark.authorize();
}

async function listSongAudio(input, options = {}) {
    const { url } = await resolveSongSource(input, options.format);
    const client = selectQuarkClient(options);
    return typeof client.list === 'function' ? client.list(url, options) : getAudioFiles(url, { ...options, client });
}

async function downloadSongAudio(input, options = {}) {
    const { url, metadata } = await resolveSongSource(input, options.format);
    const downloadOptions = { ...options, metadata: options.metadata ?? metadata };
    const client = selectQuarkClient(options);
    return typeof client.list === 'function'
        ? client.download(url, downloadOptions) : downloadShareAudio(url, { ...downloadOptions, client });
}

function getBaiduAuthorization() {
    return baiduAuthorization ??= createBaiduAuthorization();
}

function authorizeBaidu(options) {
    return getBaiduAuthorization().authorize(options);
}

async function uploadToBaidu(result, options) {
    const { BAIDU_APP_KEY, BAIDU_SECRET_KEY, BAIDU_ACCESS_TOKEN } = process.env;
    const hasBaiduApplication = Boolean(BAIDU_APP_KEY && BAIDU_SECRET_KEY);
    const accessToken = hasBaiduApplication || !BAIDU_ACCESS_TOKEN
        ? await getBaiduAuthorization().getAccessToken() : BAIDU_ACCESS_TOKEN;
    return createBaiduUploader({ accessToken })(result, options);
}

async function start() {
    try {
        process.loadEnvFile(join(__dirname, '.env'));
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
    }
    const actions = { authorizeBaidu, authorizeQuark, downloadSongAudio, listSongAudio, resolveSongSource, search };
    if (process.env.BAIDU_ACCESS_TOKEN || process.env.BAIDU_UPLOAD_DIR
        || process.env.BAIDU_APP_KEY || process.env.BAIDU_SECRET_KEY) {
        actions.uploadToBaidu = uploadToBaidu;
    }
    await runInteractive({
        actions,
        browserMode: !hasAgentCredentials() && !hasHttpCredentials(),
    });
}

if (require.main === module) {
    start().catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = {
    authorizeBaidu, authorizeQuark, createOfficialQuarkClient, createQuarkClient, downloadSongAudio, getSongLinks,
    listSongAudio, resolveSongSource, search, uploadToBaidu,
};
