const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { mkdtemp, readFile, rm, stat } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { createQuarkClient } = require('./quark');
const { createQuarkAuthorization } = require('./quark-auth');

async function fixture(t) {
    const directory = await mkdtemp(join(tmpdir(), 'my-music-quark-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const sessionPath = join(directory, 'session.json');
    let now = 1_800_000_000_000;
    let poll = 0;
    const requests = [];
    const options = {
        sessionPath, clientId: 'test-app', signKey: 'test-sign', agentId: 'test-agent',
        clientDeviceId: 'client-device', pollInterval: 1, now: () => now,
        async fetchImpl(url, request) {
            requests.push(url.pathname);
            assert.equal(request.redirect, 'error');
            assert.ok(url.searchParams.get('req_id'));
            assert.equal(request.headers['x-pan-client-id'], 'test-app');
            assert.equal(request.headers['x-pan-token'], createHash('sha256')
                .update(`${request.method}&${url.pathname}&${request.headers['x-pan-tm']}&test-sign`).digest('hex'));
            if (url.pathname === '/agent/v1/get_authorize_page_url') {
                const body = JSON.parse(request.body);
                assert.equal(request.method, 'POST');
                assert.equal(body.client_id, 'test-app');
                assert.equal(body.agent_id, 'test-agent');
                assert.equal(body.client_device_id, 'client-device');
                assert.ok(body.device_name && body.work_dir);
                return Response.json({ status: 0, data: {
                    authorize_page_url: 'https://pan.quark.cn/open/v1/oauth/agent?issued=value',
                    page_code: 'page-code', device_id: 'page-device',
                } });
            }
            if (url.pathname === '/agent/v1/oauth/get_aac_by_pagecode') {
                assert.equal(url.searchParams.get('page_code'), 'page-code');
                assert.equal(request.method, 'GET');
                const data = ++poll === 1 ? { status: 1 } : { status: 'success', agent_auth_code: 'test-code' };
                return Response.json({ status: 0, data });
            }
            if (url.pathname === '/agent/v1/oauth/agent_auth_code') {
                assert.equal(request.method, 'GET');
                assert.equal(url.searchParams.get('agent_auth_code'), 'test-code');
                assert.equal(url.searchParams.get('client_device_id'), 'client-device');
                assert.equal(url.searchParams.get('agent_id'), 'test-agent');
                assert.equal(url.searchParams.has('client_secret'), false);
                return Response.json({ status: 0, data: {
                    status: 0, access_token: 'first-token', refresh_token: 'first-refresh',
                    access_token_expires_at: now + 120_000, refresh_token_expires_at: now + 3_600_000,
                    device_id: 'test-device', user_id: 'account',
                } });
            }
            if (url.pathname === '/agent/v1/oauth/access_token/rotate') {
                assert.equal(request.headers['x-pan-client-id'], 'test-app');
                assert.deepEqual(JSON.parse(request.body), { refresh_token: 'first-refresh', device_id: 'test-device' });
                return Response.json({ status: 0, data: {
                    access_token: 'new-token', refresh_token: 'new-refresh', expires_in: 3600,
                } });
            }
            assert.equal(url.pathname, '/open/v1/user/info');
            assert.equal(url.searchParams.get('access_token'), 'first-token');
            assert.ok(request.headers['x-pan-token']);
            return Response.json({ status: 0, data: { user_id: 'account', nickname: '音乐' } });
        },
    };
    return { options, sessionPath, requests, advance: ms => { now += ms; } };
}

test('opens the Agent authorization page, polls, exchanges the code, and refreshes the saved session', async t => {
    const { options, sessionPath, requests, advance } = await fixture(t);
    const auth = createQuarkAuthorization(options);
    await assert.rejects(auth.getSession(), /尚未授权/);
    const account = await auth.authorize({ onAuthorizeUrl(value) {
        const url = new URL(value);
        assert.equal(url.origin, 'https://pan.quark.cn');
        assert.equal(url.pathname, '/open/v1/oauth/agent');
        assert.equal(url.searchParams.get('issued'), 'value');
        assert.equal(url.searchParams.has('redirect_uri'), false);
        assert.deepEqual(requests, ['/agent/v1/get_authorize_page_url']);
    } });
    assert.deepEqual(account, { userId: 'account', nickname: '音乐' });
    if (process.platform !== 'win32') assert.equal((await stat(sessionPath)).mode & 0o777, 0o600);
    const reopened = createQuarkAuthorization(options);
    assert.equal((await reopened.getSession()).accessToken, 'first-token');
    advance(121_000);
    const sessions = await Promise.all([reopened.getSession(), reopened.getSession()]);
    assert.deepEqual(sessions.map(session => session.accessToken), ['new-token', 'new-token']);
    assert.equal(JSON.parse(await readFile(sessionPath)).refreshToken, 'new-refresh');
    assert.deepEqual(requests, [
        '/agent/v1/get_authorize_page_url', '/agent/v1/oauth/get_aac_by_pagecode',
        '/agent/v1/oauth/get_aac_by_pagecode', '/agent/v1/oauth/agent_auth_code',
        '/open/v1/user/info', '/agent/v1/oauth/access_token/rotate',
    ]);

    const client = createQuarkClient({
        clientId: options.clientId, signKey: options.signKey, getSession: reopened.getSession,
        fetchImpl: async url => {
            assert.equal(url.searchParams.get('access_token'), 'new-token');
            assert.equal(url.searchParams.get('device_id'), 'test-device');
            return Response.json({ status: 1, errno: 11001, error_info: 'new-token' });
        },
    });
    await assert.rejects(client.request('/open/v1/share/detail'), error => {
        assert.equal(error.code, 'QUARK_AUTH_REQUIRED');
        assert.match(error.message, /重新登录/);
        assert.doesNotMatch(error.message, /new-token/);
        return true;
    });
});

test('cancelling Agent authorization stops polling and does not store a session', async t => {
    const { options, sessionPath, requests } = await fixture(t);
    const cancellation = new AbortController();
    const auth = createQuarkAuthorization(options);
    await assert.rejects(auth.authorize({
        signal: cancellation.signal,
        onAuthorizeUrl() { cancellation.abort(); },
    }), /已取消/);
    assert.deepEqual(requests, ['/agent/v1/get_authorize_page_url']);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});

test('a denied Agent authorization does not exchange a code or create a session', async t => {
    const { options, sessionPath, requests } = await fixture(t);
    const auth = createQuarkAuthorization({
        ...options,
        fetchImpl(url, request) {
            if (url.pathname === '/agent/v1/oauth/get_aac_by_pagecode') {
                requests.push(url.pathname);
                return Response.json({ status: 0, data: { status: 'denied' } });
            }
            return options.fetchImpl(url, request);
        },
    });
    await assert.rejects(auth.authorize({ onAuthorizeUrl() {} }), /拒绝|取消/);
    assert.deepEqual(requests, ['/agent/v1/get_authorize_page_url', '/agent/v1/oauth/get_aac_by_pagecode']);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});

test('an unsupported Agent environment stops before launching the browser', async t => {
    const { options, sessionPath, requests } = await fixture(t);
    const auth = createQuarkAuthorization({
        ...options,
        async fetchImpl(url) {
            requests.push(url.pathname);
            return Response.json({ status: 1, errno: -104 });
        },
    });
    await assert.rejects(auth.authorize({ onAuthorizeUrl: () => assert.fail('browser was opened') }), {
        code: 'QUARK_UNSUPPORTED_RUNTIME',
    });
    assert.deepEqual(requests, ['/agent/v1/get_authorize_page_url']);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});
