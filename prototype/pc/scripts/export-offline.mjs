import { readdir, readFile, writeFile } from 'node:fs/promises';

const client = new URL('../dist/client/', import.meta.url);
const output = new URL('../dist/My-Music-PC.html', import.meta.url);
const mediaDir = new URL('media/', client);
const mediaFiles = (await readdir(mediaDir)).filter(file => /\.(webp|png)$/.test(file));
const media = Object.fromEntries(await Promise.all(mediaFiles.map(async file => {
  const bytes = await readFile(new URL(file, mediaDir));
  const type = file.endsWith('.png') ? 'png' : 'webp';
  return [file, 'data:image/' + type + ';base64,' + bytes.toString('base64')];
})));
let html = await readFile(new URL('index.html', client), 'utf8');
const scriptPath = html.match(/<script\b[^>]*\bsrc="([^"]+)"/)?.[1];
const stylePath = html.match(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/)?.[1];
if (!scriptPath || !stylePath) throw new Error('Build the prototype before exporting it.');
const [js, css] = await Promise.all([scriptPath, stylePath].map(path =>
  readFile(new URL(path.replace(/^\//, ''), client), 'utf8')));
html = html
  .replace(/<link\b[^>]*rel="(?:manifest|apple-touch-icon)"[^>]*>/g, '')
  .replace('/media/icon-192.png', media['icon-192.png'])
  .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/, () =>
    '<script>globalThis.myMusicOfflineMedia=' + JSON.stringify(media) + ';</script>' +
    '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script>');
await writeFile(output, html);
console.log('Exported dist/My-Music-PC.html');
