const { createHash, randomUUID } = require('node:crypto');

const apiOrigin = 'https://open-api-drive.quark.cn';
const shareOrigin = 'https://drive-pc.quark.cn';
const guestSharePaths = {
    '/open/v1/share/detail': '/1/clouddrive/share/sharepage/v2/detail',
    '/open/v1/share/page_detail': '/1/clouddrive/share/sharepage/detail',
};
const oauthScope = 'clouddrive.base clouddrive.netdisk';
const shareClient = { pr: 'ucpro', fr: 'third' };
const apiErrorMessages = new Map([
    [10001, '夸克 API 参数或签名校验失败，请检查应用配置。'],
    [23018, '该文件超出了夸克开放接口的下载大小限制。'],
    [32003, '夸克网盘空间不足，无法转存。'],
    [32004, '夸克网盘空间不足，无法转存。'],
    [41007, '夸克分享不存在或已失效，请换一个下载链接。'],
    [41008, '夸克分享授权已失效，请重新读取分享链接。'],
]);

function validCredential(value) {
    return typeof value === 'string' && /^[\x21-\x7e]+$/.test(value) && !/[;,"]/.test(value);
}

function authorizationRequired(message = '夸克授权已失效，请重新登录夸克网盘。') {
    return Object.assign(new Error(message), { code: 'QUARK_AUTH_REQUIRED' });
}

async function sendQuarkRequest(fetchImpl, url, options) {
    try {
        return await fetchImpl(url, options);
    } catch {
        throw new Error('夸克 HTTP 请求失败，请检查网络后重试。');
    }
}

async function requestQuarkApi(path, {
    method = 'POST', query = {}, body, clientId, signKey, accessToken, deviceId, fetchImpl = fetch, signal,
} = {}, origin = apiOrigin) {
    const url = new URL(path, origin);
    if (url.origin !== origin || url.username || url.password) throw new Error('无效的夸克 API 地址。');
    method = method.toUpperCase();
    for (const [key, value] of Object.entries(query)) {
        if (value != null) url.searchParams.set(key, String(value));
    }
    url.searchParams.set('req_id', randomUUID());
    if (accessToken) url.searchParams.set('access_token', accessToken);
    if (deviceId) url.searchParams.set('device_id', deviceId);
    const headers = { accept: 'application/json' };
    if (body !== undefined) headers['content-type'] = 'application/json';
    if (signKey) {
        const time = String(Date.now());
        headers['x-pan-client-id'] = clientId;
        headers['x-pan-tm'] = time;
        headers['x-pan-token'] = createHash('sha256').update(`${method}&${url.pathname}&${time}&${signKey}`).digest('hex');
    }
    const timeout = AbortSignal.timeout(30_000);
    const response = await sendQuarkRequest(fetchImpl, url, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        redirect: 'error', signal: signal ? AbortSignal.any([timeout, signal]) : timeout,
    });
    const result = await response.json().catch(() => null);
    const guestShare = origin === shareOrigin;
    const success = guestShare ? result?.code === 0 : result?.status === 0 && !result.errno;
    const allowsEmptyData = !guestShare && url.pathname === '/open/v1/file/delete';
    if (!response.ok || !success || (!result?.data && !allowsEmptyData)) {
        const errno = Number(result?.errno || result?.code || (response.ok ? result?.status : undefined));
        const details = [];
        if (!response.ok) details.push(`HTTP ${response.status}`);
        if (Number.isSafeInteger(errno) && errno !== 0) details.push(`业务错误码 ${errno}`);
        const context = details.length ? `（${details.join('，')}）` : '';
        if (!guestShare && (response.status === 401 || errno === 11001 || errno === 31001)) {
            throw authorizationRequired(`夸克授权已失效${context}，请重新登录夸克网盘。`);
        }
        if (errno === -104) {
            throw Object.assign(new Error(`夸克拒绝了当前 Agent 环境${context}。请确认该应用和 Agent 已获准使用此授权接口。`), {
                code: 'QUARK_UNSUPPORTED_RUNTIME',
            });
        }
        const hint = apiErrorMessages.get(errno);
        const message = `夸克 ${url.pathname} 请求失败${context}。` + (hint ?? '');
        throw Object.assign(new Error(message), { errno });
    }
    return result.data ?? {};
}

function createQuarkClient({
    clientId = process.env.QUARK_CLIENT_ID,
    signKey = process.env.QUARK_SIGN_KEY,
    accessToken = process.env.QUARK_ACCESS_TOKEN,
    deviceId = process.env.QUARK_DEVICE_ID,
    getSession,
    fetchImpl = fetch,
} = {}) {
    if (!clientId || !signKey || (!getSession && !accessToken)) {
        throw new Error('请配置你自己的夸克应用凭据 QUARK_CLIENT_ID、QUARK_SIGN_KEY 和 QUARK_ACCESS_TOKEN。');
    }
    if (!validCredential(clientId) || (!getSession && !validCredential(accessToken))) {
        throw new Error('夸克应用 ID 或访问令牌格式无效。');
    }

    async function request(path, options) {
        const session = getSession ? await getSession() : { accessToken, deviceId };
        if (!validCredential(session?.accessToken)) throw authorizationRequired();
        return requestQuarkApi(path, {
            ...options, accessToken: session.accessToken, deviceId: session.deviceId, clientId, signKey, fetchImpl,
        });
    }

    async function download(url) {
        const session = getSession ? await getSession() : { accessToken, deviceId };
        if (!validCredential(session?.accessToken)) throw authorizationRequired();
        let target = new URL(url);
        const signal = AbortSignal.timeout(5 * 60_000);
        for (let count = 0; count <= 5; count++) {
            if (target.protocol !== 'https:' || target.username || target.password) {
                throw new Error('夸克返回的下载地址无效。');
            }
            const headers = {};
            const quarkHost = target.port === '' && (target.hostname === 'quark.cn' || target.hostname.endsWith('.quark.cn'));
            if (quarkHost) {
                headers.cookie = `x_pan_client_id=${clientId};x_pan_access_token=${session.accessToken}`;
            }
            const response = await sendQuarkRequest(fetchImpl, target, { method: 'GET', headers, redirect: 'manual', signal });
            if ([301, 302, 303, 307, 308].includes(response.status)) {
                const location = response.headers.get('location');
                await response.body?.cancel();
                if (!location) throw new Error('下载重定向缺少目标地址。');
                target = new URL(location, target);
                continue;
            }
            if (!response.ok || !response.body || /(?:text\/html|application\/json)/i.test(response.headers.get('content-type') ?? '')) {
                await response.body?.cancel();
                if (quarkHost && response.status === 401) throw authorizationRequired();
                throw new Error(`夸克未返回音频（HTTP ${response.status}）。`);
            }
            return response.body;
        }
        throw new Error('夸克下载重定向次数过多。');
    }

    function requestPublicShare(path, options) {
        return requestQuarkApi(guestSharePaths[path], {
            ...options, accessToken: 'guest_placeholder', fetchImpl,
        }, shareOrigin);
    }

    return { request, download, api: bindQuarkApi({ request }, requestPublicShare) };
}

function createQuarkAgentApi({ clientId, signKey, fetchImpl }) {
    const request = (path, options) => requestQuarkApi(path, { ...options, clientId, signKey, fetchImpl });
    return {
        getAuthorizePage(device, signal) {
            return request('/agent/v1/get_authorize_page_url', {
                body: { ...device, client_id: clientId },
                signal,
            });
        },
        getAuthorizationResult(pageCode, signal) {
            return request('/agent/v1/oauth/get_aac_by_pagecode', {
                method: 'GET', query: { page_code: pageCode }, signal,
            });
        },
        exchangeAgentCode(code, device, signal) {
            return request('/agent/v1/oauth/agent_auth_code', {
                method: 'GET', query: { agent_auth_code: code, ...device }, signal,
            });
        },
    };
}

function getAgentAuthorizeUrl(value, clientId, device, serverDeviceId) {
    const url = URL.canParse(value) ? new URL(value) : null;
    if (url?.origin !== 'https://pan.quark.cn' || url.username || url.password
        || url.pathname === '/open/v1/oauth/authorize') {
        throw new Error('夸克返回的 Agent 授权页地址无效。');
    }
    const fields = {
        client_id: clientId, scope: oauthScope, device_id: serverDeviceId,
        client_device_id: device.client_device_id, device_name: device.device_name, agent_id: device.agent_id,
    };
    for (const [key, field] of Object.entries(fields)) {
        if (field && !url.searchParams.has(key)) url.searchParams.set(key, field);
    }
    return url.href;
}

function rotateAccessToken({ clientId, signKey, refreshToken, deviceId, fetchImpl }) {
    return requestQuarkApi('/agent/v1/oauth/access_token/rotate', {
        clientId, signKey, fetchImpl, body: { refresh_token: refreshToken, device_id: deviceId },
    });
}

function normalizeFileNames(entries) {
    if (!Array.isArray(entries)) return entries;
    return entries.map(entry => {
        if (entry?.filename == null && typeof entry?.file_name === 'string') {
            return { ...entry, filename: entry.file_name };
        }
        return entry;
    });
}

function bindQuarkApi(client, requestPublicShare) {
    const requestShare = requestPublicShare ?? ((path, options) => client.request(path, options));
    return {
        getUserInfo({ signal } = {}) {
            return client.request('/open/v1/user/info', { method: 'GET', signal });
        },
        async getShareDetail({ pwdId, passcode, size = 50 }) {
            const flags = requestPublicShare ? { fetch_total: 1, fetch_share: 1 } : { force: 0 };
            const data = await requestShare('/open/v1/share/detail', {
                query: shareClient, body: { pwd_id: pwdId, passcode, page: 1, size, ...flags },
            });
            return { ...data, list: normalizeFileNames(data.list ?? data.detail_info?.list) };
        },
        async getSharePage({ pwdId, stoken, folderFid = '0', page = 1, size = 50 }) {
            const data = await requestShare('/open/v1/share/page_detail', {
                method: 'GET',
                query: {
                    ...shareClient, pwd_id: pwdId, stoken, pdir_fid: folderFid, _page: page,
                    _size: size, _fetch_total: 1, _fetch_share: 1,
                },
            });
            return { ...data, list: normalizeFileNames(data.list) };
        },
        createDirectory({ path, parentFid = '0' }) {
            return client.request('/open/v1/dir', { body: { dir_path: path, pdir_fid: parentFid } });
        },
        async listFiles({ folderFid = '0', cursor, size = 50 } = {}) {
            try {
                const data = await client.request('/open/v1/file/list', {
                    body: { parent_fid: folderFid, sort: 'updated_at:desc', size, query_cursor: cursor },
                });
                return { ...data, file_list: normalizeFileNames(data.file_list) };
            } catch (error) {
                if (error.errno !== 41004) throw error;
                return { file_list: [], last_page: true };
            }
        },
        saveShareFiles({ pwdId, stoken, fids, grants, folderFid }) {
            return client.request('/open/v1/share/saveas', {
                body: { pwd_id: pwdId, stoken, fid_list: fids, fid_token_list: grants, to_pdir_fid: folderFid },
            });
        },
        getTask(taskId) {
            return client.request('/open/v1/task/query', { body: { task_id: taskId } });
        },
        getDownloadUrl(fid) {
            return client.request('/open/v1/file/get_download_url', { body: { fid } });
        },
        deleteSavedFile(fid) {
            if (typeof fid !== 'string' || !fid) throw new Error('缺少需要清理的转存文件 ID。');
            return client.request('/open/v1/file/delete', { body: { action_type: 1, fid_list: [fid] } });
        },
    };
}

module.exports = {
    authorizationRequired, bindQuarkApi, createQuarkAgentApi, createQuarkClient, getAgentAuthorizeUrl,
    rotateAccessToken, validCredential,
};
