import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const folder = new URL('../src/translations/', import.meta.url);
const files = readdirSync(folder);
const load = file => JSON.parse(readFileSync(new URL(file, folder), 'utf8'));
// Path and placeholders of every text, e.g. "card.best {n}".
const shape = (value, path = '') => typeof value === 'string'
  ? [`${path} ${(value.match(/\{\w+\}/g) || []).join()}`]
  : Object.entries(value).flatMap(([key, v]) => shape(v, path ? `${path}.${key}` : key));

test('every language has all texts of the English file', () => {
  const english = shape(load('en.json')).sort();
  for (const file of files) {
    assert.deepEqual(shape(load(file)).sort(), english, file);
    assert.ok(!/(: |\s)""/.test(JSON.stringify(load(file), null, 1)), `${file} has an empty text`);
  }
});

test('every language file is registered', () => {
  const source = readFileSync(new URL('../src/translations.js', import.meta.url), 'utf8');
  for (const file of files) assert.ok(source.includes(`./translations/${file}`), file);
});
