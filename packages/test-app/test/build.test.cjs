'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { dirname, join } = require('node:path');
const test = require('node:test');

const APP_ROOT = join(__dirname, '..');
const EMBER = join(dirname(require.resolve('ember-cli/package.json')), 'bin/ember');
const PACKAGES = { host: '.', addon: 'branded-addon', engine: 'branded-engine' };

test('emits the default assets of the host, its addons and its engines', (context) => {
  const { read } = build(context, { BRAND: 'default' });

  Object.entries(PACKAGES).forEach(([name, destination]) => {
    assert.equal(read(destination, 'brand.txt'), `${name} default\n`);
    assert.equal(read(destination, 'shared.txt'), `${name} shared\n`);
  });
  assert.match(read('index.html'), /<title>Upfluence Software<\/title>/);
  assert.doesNotMatch(read('index.html'), /--color-primary/);
});

test('overrides them with the assets, page title and color scheme of the selected brand', (context) => {
  const { read } = build(context, { BRAND: 'brand2', BRAND_PAGE_TITLE: 'Brand Two' });

  Object.entries(PACKAGES).forEach(([name, destination]) => {
    assert.equal(read(destination, 'brand.txt'), `${name} brand2\n`);
    assert.equal(read(destination, 'shared.txt'), `${name} shared\n`);
  });
  assert.match(read('index.html'), /<title>Brand Two<\/title>/);
  assert.match(read('index.html'), /<style>:root { --color-primary: #123c69; }<\/style>/);
});

test('fails when a host loads branded packages without the bundler', (context) => {
  const { status, output } = build(context, { WITHOUT: 'bundler' });

  assert.notEqual(status, 0);
  assert.match(output, /ships brand assets that only @upfluence\/ember-brand-bundler can emit/);
});

test('fails when a host installs the bundler without calling withBrandAssets', (context) => {
  const { status, output } = build(context, { WITHOUT: 'withBrandAssets' });

  assert.notEqual(status, 0);
  assert.match(output, /test-app installs @upfluence\/ember-brand-bundler but never calls withBrandAssets/);
});

function build(context, environment) {
  const outputPath = mkdtempSync(join(tmpdir(), 'ember-brand-bundler-build-'));
  context.after(() => rmSync(outputPath, { recursive: true, force: true }));

  const { status, stdout, stderr } = spawnSync(
    process.execPath,
    [EMBER, 'build', '--environment=production', '--output-path', outputPath],
    { cwd: APP_ROOT, env: { ...process.env, ...environment }, encoding: 'utf8' }
  );
  const output = stdout + stderr;

  if (!environment.WITHOUT) assert.equal(status, 0, output);

  return { status, output, read: (...path) => readFileSync(join(outputPath, ...path), 'utf8') };
}
