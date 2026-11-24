import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const client = fileURLToPath(new URL('../dist/client/', import.meta.url));
const output = new URL('../dist/My-Music.html', import.meta.url);
const mimeTypes = {
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function inlineAssets(source) {
  return source.replace(/\/(?:assets|media)\/[\w./-]+/g, path => {
    const mime = mimeTypes[extname(path)];
    if (!mime) return path;
    const data = readFileSync(join(client, path)).toString('base64');
    return `data:${mime};base64,${data}`;
  });
}

const html = readFileSync(join(client, 'index.html'), 'utf8');
const assetNames = readdirSync(join(client, 'assets'));
const scriptName = assetNames.find(name => /^index-.*\.js$/.test(name));
const cssName = assetNames.find(name => /^index-.*\.css$/.test(name));
if (!scriptName || !cssName) throw new Error('Missing prototype build. Run npm run build first.');

const script = inlineAssets(readFileSync(join(client, 'assets', scriptName), 'utf8'))
  .replace(/<\/script/gi, '<\\/script');
const css = inlineAssets(readFileSync(join(client, 'assets', cssName), 'utf8'));
const page = inlineAssets(html)
  .replace(/<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/, () => `<script type="module">${script}</script>`)
  .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`);
writeFileSync(output, page);
console.log('Saved dist/My-Music.html');
