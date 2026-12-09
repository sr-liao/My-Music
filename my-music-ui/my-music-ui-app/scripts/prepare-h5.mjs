import { copyFile, readFile, writeFile } from 'node:fs/promises'

const output = new URL('../unpackage/dist/build/web/', import.meta.url)
const manifest = new URL('static/manifest.webmanifest', output)
const { icons, scope, start_url } = JSON.parse(await readFile(manifest, 'utf8'))
if (new URL(scope, manifest).href !== output.href || new URL(start_url, manifest).href !== output.href) {
  throw new Error('移动 H5 安装清单的入口或作用域不正确')
}
for (const { src, sizes } of icons) {
  const [width, height] = sizes.split('x').map(Number)
  const image = await readFile(new URL(src, manifest))
  if (image.readUInt32BE(16) !== width || image.readUInt32BE(20) !== height) {
    throw new Error('移动 H5 图标尺寸与清单不一致')
  }
}
await copyFile(new URL('../public/sw.js', import.meta.url), new URL('sw.js', output))

const entry = new URL('index.html', output)
const html = await readFile(entry, 'utf8')
const manifestLink = /(<link\b[^>]*\brel="manifest"[^>]*\bhref=")[^"]+(")/i
if (!manifestLink.test(html)) throw new Error('移动 H5 页面缺少安装清单')
await writeFile(entry, html.replace(manifestLink, '$1./static/manifest.webmanifest$2'))
