const { createHash, randomUUID } = require('node:crypto');
const { mkdir, readFile, rename, rm, writeFile } = require('node:fs/promises');
const { setTimeout: delay } = require('node:timers/promises');
const { dirname, join } = require('node:path');
const { normalizeBaiduDirectory, verifyBaiduDirectory } = require('./baidu');

const oauthOrigin = 'https://openapi.baidu.com';
const baiduHosts = new Set(['openapi.baidu.com', 'pan.baidu.com', 'yun.baidu.com', 'passport.baidu.com']);

function isBaiduQrCodeUrl(url) {
    return url.protocol === 'https:' && baiduHosts.has(url.hostname) && !url.port && !url.username && !url.password;
}

function getQrCodeUrl(value) {
    const url = URL.canParse(value) ? new URL(value) : null;
    if (url?.protocol === 'http:') url.protocol = 'https:';
    if (!url || !isBaiduQrCodeUrl(url)) throw new Error('百度网盘返回的授权二维码地址无效。');
    return url.href;
}

async function requestOAuth(path, query, fetchImpl, signal) {
    const url = new URL(path, oauthOrigin);
    url.search = new URLSearchParams(query);
    const timeout = AbortSignal.timeout(30_000);
    let response;
    try {
        response = await fetchImpl(url, {
            method: 'GET', redirect: 'error', signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        });
    } catch {
        throw new Error('百度网盘授权请求失败，请检查网络后重试。');
    }
    return { status: response.status, ok: response.ok, data: await response.json().catch(() => null) };
}

function authorizationError(step, { status, data }) {
    switch (data?.error) {
    case 'expired_token':
        return new Error('百度网盘设备码已过期，请重新授权。');
    case 'access_denied':
    case 'authorization_declined':
        return new Error('百度网盘授权被拒绝或取消。');
    case 'invalid_client':
    case 'unauthorized_client':
        return new Error('百度网盘未接受应用配置，请检查 AppKey、SecretKey 和设备码授权权限。');
    case 'invalid_scope':
        return new Error('百度网盘应用未获得所需的网盘授权范围。');
    default:
        return new Error(`百度网盘${step}失败（HTTP ${status}）。`);
    }
}

function validToken(token) {
    return typeof token === 'string' && /^[\x21-\x7e]+$/.test(token);
}

function createBaiduAuthorization({
    appKey = process.env.BAIDU_APP_KEY,
    secretKey = process.env.BAIDU_SECRET_KEY,
    remoteRoot = process.env.BAIDU_UPLOAD_DIR,
    sessionPath,
    fetchImpl = fetch,
    pause = (ms, signal) => delay(ms, undefined, { signal }),
    now = Date.now,
} = {}) {
    if (!appKey || !secretKey) throw new Error('请先在 demo/.env 中填写 BAIDU_APP_KEY 和 BAIDU_SECRET_KEY。');
    const directory = normalizeBaiduDirectory(remoteRoot);
    const key = createHash('sha256').update(JSON.stringify(['device', appKey, directory])).digest('hex');
    sessionPath ??= join(__dirname, '.baidu-runtime', key + '.json');
    let pendingAuthorization;

    async function saveSession(session) {
        await mkdir(dirname(sessionPath), { recursive: true, mode: 0o700 });
        const temporary = sessionPath + '.' + randomUUID();
        try {
            await writeFile(temporary, JSON.stringify(session), { flag: 'wx', mode: 0o600 });
            await rename(temporary, sessionPath);
        } finally {
            await rm(temporary, { force: true });
        }
    }

    async function getTokenForDevice(device, signal) {
        let interval = Number(device.interval);
        interval = Number.isSafeInteger(interval) && interval > 0 ? interval * 1000 : 5000;
        for (;;) {
            signal.throwIfAborted();
            await pause(Math.min(interval, 2_147_483_647), signal);
            signal.throwIfAborted();
            const result = await requestOAuth('/oauth/2.0/token', {
                grant_type: 'device_token', code: device.device_code, client_id: appKey, client_secret: secretKey,
            }, fetchImpl, signal);
            if (result.ok && validToken(result.data?.access_token)) return result.data;
            if (result.data?.error === 'authorization_pending') continue;
            if (result.data?.error === 'slow_down' || result.status === 429) {
                interval += 5000;
                continue;
            }
            throw authorizationError('换取令牌', result);
        }
    }

    async function login({ onDeviceCode, signal }) {
        let deviceDeadline;
        try {
            signal?.throwIfAborted();
            const result = await requestOAuth('/oauth/2.0/device/code', {
                response_type: 'device_code', client_id: appKey, scope: 'basic,netdisk',
            }, fetchImpl, signal);
            if (!result.ok || result.data?.error) throw authorizationError('获取设备码', result);
            const device = result.data;
            const deviceLifetime = Number(device?.expires_in) * 1000;
            if (!validToken(device?.device_code) || !Number.isSafeInteger(deviceLifetime) || deviceLifetime <= 0) {
                throw new Error('百度网盘未返回有效的设备码或有效期。');
            }
            const qrCodeUrl = getQrCodeUrl(device.qrcode_url);
            deviceDeadline = AbortSignal.timeout(Math.min(deviceLifetime, 2_147_483_647));
            const operation = signal ? AbortSignal.any([signal, deviceDeadline]) : deviceDeadline;
            await onDeviceCode({ qrCodeUrl });
            const data = await getTokenForDevice(device, operation);
            deviceDeadline = undefined;
            const duration = Number(data.expires_in) * 1000;
            if (!Number.isSafeInteger(duration) || duration <= 0) {
                throw new Error('百度网盘未返回有效的令牌有效期。');
            }
            const expiresAt = now() + duration;
            try {
                await verifyBaiduDirectory(data.access_token, directory, fetchImpl, signal);
            } catch (error) {
                throw new Error('无法读取配置的百度网盘目录，请确认 BAIDU_UPLOAD_DIR 和应用权限。' + error.message);
            }
            signal?.throwIfAborted();
            await saveSession({ accessToken: data.access_token, expiresAt });
            return { directory };
        } catch (error) {
            if (signal?.aborted) throw new Error('已取消百度网盘授权。');
            if (deviceDeadline?.aborted) throw new Error('百度网盘设备码已过期，请重新授权。');
            throw error;
        }
    }

    return {
        authorize(options) {
            if (typeof options?.onDeviceCode !== 'function') throw new Error('百度网盘授权需要显示二维码。');
            pendingAuthorization ??= login(options).finally(() => { pendingAuthorization = undefined; });
            return pendingAuthorization;
        },
        async getAccessToken() {
            await pendingAuthorization;
            let session;
            try {
                session = JSON.parse(await readFile(sessionPath, 'utf8'));
            } catch (error) {
                if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
            }
            if (!validToken(session?.accessToken) || !Number.isSafeInteger(session.expiresAt)) {
                throw new Error('请先授权百度网盘（终端菜单 4）。');
            }
            if (session.expiresAt <= now() + 30_000) throw new Error('百度网盘授权已过期，请在终端菜单 4 重新授权。');
            return session.accessToken;
        },
    };
}

module.exports = { createBaiduAuthorization, isBaiduQrCodeUrl };
