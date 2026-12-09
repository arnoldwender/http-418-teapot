import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const sourcePath = path.resolve(import.meta.dirname, '../src/data/teapot-content.ts');
const tsCode = fs.readFileSync(sourcePath, 'utf8');
const jsCode = ts.transpileModule(tsCode, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

const mod = { exports: {} };
vm.runInNewContext(jsCode, { module: mod, exports: mod.exports });
const { glitchText, generatePrice, TEA_MENU, HTTP_STATUS_TEAS } = mod.exports;

test('TEA_MENU includes both brewable teas and 418 forbidden coffee entries', () => {
  assert.ok(TEA_MENU.some((t) => t.status === 'AVAILABLE'));
  assert.ok(TEA_MENU.some((t) => t.status === '418 FORBIDDEN'));
  assert.ok(HTTP_STATUS_TEAS.some((t) => t.code === 418));
});

test('glitchText preserves length and generatePrice charges zero for refused coffee', () => {
  const original = 'I AM A TEAPOT';
  assert.equal(glitchText(original, 0).length, original.length);
  assert.equal(generatePrice('coffee-refused'), 0);
  assert.ok(generatePrice('tea-brewed') > 0);
});
