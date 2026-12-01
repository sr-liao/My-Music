const assert = require('node:assert/strict');
const { mkdtemp, rm, stat } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { createBaiduAuthorization } = require('./baidu-auth');

async function fixture(t) {
    const directory = await mkdtemp(join(tmpdir(), 'my-music-baidu-auth-'));
    t.after(() => rm(directory, { recursive: true, force: true }));
    const sessionPath = join(directory, 'session.json');
    const requests = [];
    const waits = [];
    let now = 1_800_000_000_000;
    let polls = 0;
    const options = {
        appKey: 'fixture-app', secretKey: 'fixture-secret', remoteRoot: '/apps/My-Music',
        now: () => now, sessionPath,
        async pause(ms) { waits.push(ms); },
        async fetchImpl(url, init) {
            requests.push(url.pathname);
            assert.equal(init.method, 'GET');
            assert.equal(init.redirect, 'error');
            assert.equal(url.searchParams.has('redirect_uri'), false);
            if (url.pathname === '/oauth/2.0/device/code') {
                assert.equal(url.origin, 'https://openapi.baidu.com');
                assert.equal(url.searchParams.get('response_type'), 'device_code');
                assert.equal(url.searchParams.get('client_id'), options.appKey);
                assert.equal(url.searchParams.get('scope'), 'basic,netdisk');
                assert.equal(url.searchParams.has('client_secret'), false);
                return Response.json({
                    device_code: 'fixture-device-secret',
                    qrcode_url: 'http://openapi.baidu.com/device/qrcode/fixture/scan', expires_in: 300, interval: 2,
                });
            }
            if (url.pathname === '/oauth/2.0/token') {
                assert.equal(url.origin, 'https://openapi.baidu.com');
                assert.equal(url.searchParams.get('grant_type'), 'device_token');
                assert.equal(url.searchParams.get('client_id'), options.appKey);
                assert.equal(url.searchParams.get('client_secret'), options.secretKey);
                assert.equal(url.searchParams.get('code'), 'fixture-device-secret');
                polls++;
                if (polls === 1) return Response.json({ error: 'authorization_pending' }, { status: 400 });
                if (polls === 2) return Response.json({ error: 'slow_down' }, { status: 400 });
                return Response.json({ access_token: 'fixture-token', expires_in: 3600, scope: 'basic,netdisk' });
            }
            assert.equal(url.origin, 'https://pan.baidu.com');
            assert.equal(url.pathname, '/rest/2.0/xpan/file');
            assert.equal(url.searchParams.get('method'), 'list');
            assert.equal(url.searchParams.get('dir'), options.remoteRoot);
            assert.equal(url.searchParams.get('access_token'), 'fixture-token');
            return Response.json({ errno: 0, list: [] });
        },
    };
    return { options, requests, waits, sessionPath, advance: amount => { now += amount; } };
}

test('shows the official QR code, respects the polling interval and saves a reusable Baidu device session', async t => {
    const { options, sessionPath, requests, waits, advance } = await fixture(t);
    const auth = createBaiduAuthorization(options);
    await assert.rejects(auth.getAccessToken(), /先授权百度网盘/);
    const result = await auth.authorize({ onDeviceCode(device) {
        assert.deepEqual(device, { qrCodeUrl: 'https://openapi.baidu.com/device/qrcode/fixture/scan' });
        assert.deepEqual(requests, ['/oauth/2.0/device/code']);
    } });
    assert.deepEqual(result, { directory: '/apps/My-Music' });
    assert.deepEqual(waits, [2_000, 2_000, 7_000]);
    assert.deepEqual(requests, [
        '/oauth/2.0/device/code', '/oauth/2.0/token', '/oauth/2.0/token', '/oauth/2.0/token', '/rest/2.0/xpan/file',
    ]);
    if (process.platform !== 'win32') assert.equal((await stat(sessionPath)).mode & 0o777, 0o600);
    const reopened = createBaiduAuthorization(options);
    assert.equal(await reopened.getAccessToken(), 'fixture-token');
    advance(3_601_000);
    await assert.rejects(reopened.getAccessToken(), /授权已过期/);
});

test('rejects a QR code URL outside Baidu before showing it or polling for a token', async t => {
    const { options, requests } = await fixture(t);
    const auth = createBaiduAuthorization({
        ...options,
        async fetchImpl(url) {
            requests.push(url.pathname);
            return Response.json({
                device_code: 'fixture-device-secret', qrcode_url: 'https://example.test/qrcode', expires_in: 300,
            });
        },
    });
    await assert.rejects(auth.authorize({ onDeviceCode: () => assert.fail('unexpected browser launch') }), /二维码地址无效/);
    assert.deepEqual(requests, ['/oauth/2.0/device/code']);
});

test('cancels device authorization before polling and saves no token', async t => {
    const { options, requests, sessionPath } = await fixture(t);
    const cancellation = new AbortController();
    const auth = createBaiduAuthorization(options);
    await assert.rejects(auth.authorize({
        signal: cancellation.signal,
        onDeviceCode() { cancellation.abort(); },
    }), /取消/);
    assert.deepEqual(requests, ['/oauth/2.0/device/code']);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});

test('stops polling on an expired device code', async t => {
    const { options, sessionPath } = await fixture(t);
    const auth = createBaiduAuthorization({
        ...options,
        async fetchImpl(url, init) {
            if (url.pathname === '/oauth/2.0/token') return Response.json({ error: 'expired_token' }, { status: 400 });
            return options.fetchImpl(url, init);
        },
    });
    await assert.rejects(auth.authorize({ onDeviceCode() {} }), /设备码已过期/);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});

test('does not save the token if the configured upload directory is inaccessible', async t => {
    const { options, sessionPath } = await fixture(t);
    const auth = createBaiduAuthorization({
        ...options,
        async fetchImpl(url, init) {
            if (url.pathname === '/rest/2.0/xpan/file') return Response.json({ errno: -6 });
            return options.fetchImpl(url, init);
        },
    });
    await assert.rejects(auth.authorize({ onDeviceCode() {} }), /无法读取配置的百度网盘目录/);
    await assert.rejects(stat(sessionPath), { code: 'ENOENT' });
});
