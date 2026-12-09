import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const publicDir = new URL('../public/', import.meta.url)
const manifestUrl = new URL('manifest.webmanifest', publicDir)

test('PC 安装入口和缓存脚本在客户端部署范围内，图标来自统一套件', async () => {
  const manifest = JSON.parse(await readFile(manifestUrl, 'utf8'))
  assert.equal(new URL(manifest.start_url, manifestUrl).href, publicDir.href)
  assert.equal(new URL(manifest.scope, manifestUrl).href, publicDir.href)
  assert.equal(manifest.display, 'standalone')
  for (const { src, sizes } of manifest.icons) {
    const [width, height] = sizes.split('x').map(Number)
    const icon = await readFile(new URL(src, manifestUrl))
    const kit = await readFile(new URL(`../../../prototype/branding/logo-${width}.png`, publicDir))
    assert.deepEqual(icon, kit)
    assert.equal(icon.readUInt32BE(16), width)
    assert.equal(icon.readUInt32BE(20), height)
  }
})
