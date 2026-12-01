const { createHash, randomUUID } = require('node:crypto');
const { mkdir, readFile, rename, rm, writeFile } = require('node:fs/promises');
const { dirname, join } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const {
    authorizationRequired, createQuarkAgentApi, createQuarkClient, getAgentAuthorizeUrl, rotateAccessToken,
    validCredential,
} = require('./quark-api');

function timestamp(value) {
    const number = Number(value);
    return Number.isSafeInteger(number) && number > 0 ? number : undefined;
}

function normalizeSession(data, now, previous = {}) {
    if (!validCredential(data.access_token)) throw new Error('夸克返回的访问令牌无效。');
    const expiresIn = timestamp(data.expires_in);
    return {
        accessToken: data.access_token,
        expiresAt: timestamp(data.access_token_expired_at ?? data.access_token_expires_at)
            ?? (expiresIn ? now + expiresIn * 1000 : undefined),
        refreshToken: validCredential(data.refresh_token) ? data.refresh_token : previous.refreshToken,
        refreshExpiresAt: timestamp(data.refresh_token_expired_at ?? data.refresh_token_expires_at)
            ?? (data.refresh_token && data.refresh_token !== previous.refreshToken ? undefined : previous.refreshExpiresAt),
        deviceId: validCredential(data.device_id) ? data.device_id : previous.deviceId,
        clientDeviceId: previous.clientDeviceId,
    };
}

function createQuarkAuthorization({
    clientId = process.env.QUARK_CLIENT_ID,
    signKey = process.env.QUARK_SIGN_KEY,
    agentId = process.env.QUARK_AGENT_ID,
    clientDeviceId = process.env.QUARK_CLIENT_DEVICE_ID,
    deviceName = process.env.QUARK_DEVICE_NAME || 'My-Music',
    fetchImpl = fetch,
    now = Date.now,
    pollInterval = 2000,
    sessionPath,
} = {}) {
    if (!validCredential(clientId) || !signKey || !validCredential(agentId)
        || (clientDeviceId && !validCredential(clientDeviceId))) {
        throw new Error('请配置获准使用 Agent 授权的 QUARK_CLIENT_ID、QUARK_SIGN_KEY 和 QUARK_AGENT_ID。');
    }
    const appId = createHash('sha256').update(JSON.stringify([clientId, agentId])).digest('hex');
    sessionPath ??= join(__dirname, '.quark-runtime', 'agent', appId + '.json');
    const agentApi = createQuarkAgentApi({ clientId, signKey, fetchImpl });
    let pendingRefresh;
    let pendingLogin;

    async function saveSession(session) {
        await mkdir(dirname(sessionPath), { recursive: true, mode: 0o700 });
        const temporary = sessionPath + '.' + randomUUID();
        try {
            await writeFile(temporary, JSON.stringify(session), { mode: 0o600, flag: 'wx' });
            await rename(temporary, sessionPath);
        } finally {
            await rm(temporary, { force: true });
        }
        return session;
    }

    async function readSession() {
        try {
            return JSON.parse(await readFile(sessionPath, 'utf8'));
        } catch (error) {
            if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
        }
    }

    async function pollForAgentCode(pageCode, signal) {
        for (;;) {
            signal.throwIfAborted();
            const { status, agent_auth_code: code } = await agentApi.getAuthorizationResult(pageCode, signal);
            if (status === 'expired') throw new Error('夸克授权页已过期，请重新登录。');
            if (['denied', 'rejected', 'cancelled', 'canceled'].includes(status)) {
                throw new Error('夸克授权被拒绝或取消，请重新登录。');
            }
            if (validCredential(code)) return code;
            await delay(pollInterval, undefined, { signal });
        }
    }

    async function login({ onAuthorizeUrl, signal }) {
        const deadline = AbortSignal.timeout(3 * 60_000);
        const authorizationSignal = signal ? AbortSignal.any([signal, deadline]) : deadline;
        try {
            const previous = await readSession();
            const device = {
                client_device_id: clientDeviceId || previous?.clientDeviceId || randomUUID(),
                device_name: deviceName,
                agent_id: agentId,
                work_dir: '.',
            };
            authorizationSignal.throwIfAborted();
            const page = await agentApi.getAuthorizePage(device, authorizationSignal);
            if (!validCredential(page.page_code)) throw new Error('夸克未返回有效的授权页码。');
            const deviceId = validCredential(page.device_id) ? page.device_id : undefined;
            await onAuthorizeUrl(getAgentAuthorizeUrl(page.authorize_page_url, clientId, device, deviceId));
            const code = await pollForAgentCode(page.page_code, authorizationSignal);
            const tokens = await agentApi.exchangeAgentCode(code, device, authorizationSignal);
            if (tokens.status === 'expired') throw new Error('夸克 Agent 授权码已过期，请重新登录。');
            const session = normalizeSession(tokens, now(), { deviceId, clientDeviceId: device.client_device_id });
            const client = createQuarkClient({
                clientId, signKey, accessToken: session.accessToken, deviceId: session.deviceId, fetchImpl,
            });
            const { user_id: userId, nickname } = await client.api.getUserInfo({ signal: authorizationSignal });
            if (typeof userId !== 'string' || !userId || (tokens.user_id && String(tokens.user_id) !== userId)) {
                throw new Error('夸克返回的授权账号与令牌账号不一致或缺失。');
            }
            authorizationSignal.throwIfAborted();
            await saveSession(session);
            return { userId, nickname: typeof nickname === 'string' ? nickname : undefined };
        } catch (error) {
            if (signal?.aborted) throw new Error('已取消夸克授权。');
            if (deadline.aborted) throw new Error('等待夸克授权超时，请重新登录。');
            throw error;
        }
    }

    async function getSession() {
        const session = await readSession();
        if (!validCredential(session?.accessToken)) {
            throw authorizationRequired('夸克尚未授权，请登录夸克网盘。');
        }
        if (!session.expiresAt || session.expiresAt > now() + 30_000) return session;
        if (!validCredential(session.refreshToken) || !validCredential(session.deviceId)
            || (session.refreshExpiresAt && session.refreshExpiresAt <= now())) {
            if (session.expiresAt > now()) return session;
            throw authorizationRequired();
        }
        const tokens = await rotateAccessToken({
            clientId, signKey, fetchImpl, refreshToken: session.refreshToken, deviceId: session.deviceId,
        });
        return saveSession(normalizeSession(tokens, now(), session));
    }

    return {
        authorize(options) {
            if (typeof options?.onAuthorizeUrl !== 'function') {
                throw new Error('发起夸克应用授权时需要提供 onAuthorizeUrl 以打开授权页。');
            }
            pendingLogin ??= Promise.resolve(pendingRefresh).catch(() => {}).then(() => login(options))
                .finally(() => { pendingLogin = undefined; });
            return pendingLogin;
        },
        async getSession() {
            await pendingLogin;
            pendingRefresh ??= getSession().finally(() => { pendingRefresh = undefined; });
            return pendingRefresh;
        },
    };
}

module.exports = { createQuarkAuthorization };
