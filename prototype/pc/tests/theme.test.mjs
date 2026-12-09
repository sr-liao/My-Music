import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const mobile = readFileSync(new URL('../../app/src/prototype.css', import.meta.url), 'utf8');
const desktop = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const tokens = sheet => {
  const [light, dark] = [...sheet.matchAll(/[^{}]+\{([^}]+)\}/g)];
  const extract = body => Object.fromEntries([...body.matchAll(/(--[a-z-]+):\s*([^;]+);/g)]
    .map(([,key,value]) => [key,value.trim().toLowerCase()]));
  const base = extract(light[1]);
  return { light: base, dark: { ...base, ...extract(dark[1]) } };
};

test('PC inherits the App palette in light and dark mode', () => {
  assert.deepEqual(tokens(desktop), tokens(mobile));
});
