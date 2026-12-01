const assert = require('node:assert/strict');
const { mkdtemp, readFile, rm, writeFile } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { createOfficialQuarkClient } = require('./quark-cli');
const { listSongAudio, downloadSongAudio } = require('./main');

test('authorizes and uses the official script for sharing and downloading', async t => {
    const dir = await mkdtemp(join(tmpdir(), 'quark-official-test-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const script = join(dir, 'cli.cjs');
    const calls = join(dir, 'calls.jsonl');
    await writeFile(script, String.raw`
const fs = require('node:fs');
const path = require('node:path');
const [action, ...args] = process.argv.slice(2);
const param = name => args[args.indexOf(name) + 1];
const file = { fid: 'share-fid', filename: 'song.flac', file_type: '1', size: 3 };
const saved = path.join(__dirname, 'saved');
const auth = path.join(__dirname, 'auth');
fs.appendFileSync(path.join(__dirname, 'calls.jsonl'), JSON.stringify([action, ...args]) + '\n');
const result = (data, code = 0) => fs.writeSync(1, JSON.stringify({ type: 'result', action, code, data }) + '\n');
if (action === 'login') {
    fs.writeFileSync(auth, '');
    result({});
} else if (!fs.existsSync(auth)) {
    result({}, -1408);
} else if (action === 'share-detail') {
    result({ files: [file] });
} else if (action === 'create-folder') {
    result({ fid: 'folder' });
} else if (action === 'browse') {
    const file_path = path.join(param('--task-dir'), 'list.jsonl');
    fs.writeFileSync(file_path, fs.existsSync(saved) ? JSON.stringify({ ...file, fid: 'drive-fid' }) : '');
    result({ file_path, hasMore: false });
} else if (action === 'saveas' && param('--fid-list') === 'share-fid' && param('--to-pdir-fid') === 'folder') {
    fs.writeFileSync(saved, '');
    result({ status: 2, save_as: { to_pdir_fid: 'folder' } });
} else if (action === 'download' && param('--fid') === 'drive-fid') {
    const output = param('--output-dir');
    fs.mkdirSync(output, { recursive: true });
    const filePath = path.join(output, 'song.flac');
    fs.writeFileSync(filePath, 'abc');
    fs.writeSync(1, JSON.stringify({ type: 'progress', action, data: { current: 3, total: 3 } }) + '\n');
    result({ filePath });
} else {
    result({}, 99);
}
`);
    const client = createOfficialQuarkClient({ script });
    const url = 'https://pan.quark.cn/s/demo';
    await assert.rejects(listSongAudio(url, { client }), { code: 'QUARK_AUTH_REQUIRED' });
    await client.authorize();
    assert.deepEqual(await listSongAudio(url, { client }), [
        { fid: 'share-fid', filename: 'song.flac', path: 'song.flac', size: 3 },
    ]);
    for (const output of ['first', 'second']) {
        const progress = [];
        const file = await downloadSongAudio(url, {
            client, output: join(dir, output), onProgress: update => progress.push(update),
        });
        assert.equal(await readFile(file.filePath, 'utf8'), 'abc');
        assert.deepEqual(progress, [{ transferred: 3, total: 3 }]);
    }
    const commands = (await readFile(calls, 'utf8')).trim().split('\n').map(line => JSON.parse(line)[0]);
    assert.equal(commands.filter(action => action === 'saveas').length, 1);
    assert.equal(commands.filter(action => action === 'login').length, 1);
});

test('reports the official runtime restriction separately from missing account authorization', async t => {
    const dir = await mkdtemp(join(tmpdir(), 'quark-runtime-test-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const script = join(dir, 'cli.cjs');
    await writeFile(script, `
        require('node:fs').writeSync(1, JSON.stringify({
            type: 'result',
            action: 'runtime',
            code: -104,
            msg: '无法识别当前 Agent 环境，禁止继续使用',
        }) + '\\n');
        process.exitCode = 1;
    `);
    const client = createOfficialQuarkClient({ script });
    await assert.rejects(client.authorize(), error => {
        assert.equal(error.code, 'QUARK_UNSUPPORTED_RUNTIME');
        assert.match(error.message, /独立终端.*HTTP 授权/);
        return true;
    });
});
