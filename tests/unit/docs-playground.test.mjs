import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import sidebars from '../../docs/sidebars.js';

const docs = fileURLToPath(new URL('../../docs/', import.meta.url));

test('UniversalService is reachable from Tools and keeps the notification demo in both languages', () => {
  const page = 'utilities/universal-service';
  const tools = sidebars.docs.find((section) => section.label === 'Nástroje');
  assert.ok(tools.items.includes(page));

  for (const locale of ['docs', 'i18n/en/docusaurus-plugin-content-docs/current']) {
    const root = join(docs, locale);
    const source = readFileSync(join(root, page + '.md'), 'utf8');
    assert.ok(source.includes('/usage/v1/universal-service/notifications/demo.html'));
    assert.ok(source.includes('@site/static/usage/v1/universal-service/notifications/index.md'));
    assert.doesNotMatch(source, /<APIList\b/);
    assert.ok(!existsSync(join(root, 'api.md')), 'The old API index would shadow the redirect');
  }
});

test('published playgrounds load their own preview and all source files', () => {
  const examples = new Set();
  for (const locale of ['docs', 'i18n/en/docusaurus-plugin-content-docs/current']) {
    const root = join(docs, locale);
    for (const page of readdirSync(root, { recursive: true }).filter((file) => /\.mdx?$/.test(file))) {
      const source = readFileSync(join(root, page), 'utf8');
      for (const [, path] of source.matchAll(/from ['"]@site\/static\/(usage\/v1\/[^'"]+)\/index\.md['"]/g)) {
        examples.add(path);
      }
    }
  }

  assert.ok(examples.size > 0);
  for (const path of examples) {
    const folder = join(docs, 'static', path);
    const index = readFileSync(join(folder, 'index.md'), 'utf8');
    assert.equal(index.match(/src=['"]([^'"]+)['"]/)?.[1], path + '/demo.html', path);
    // sync:wje-assets builds this preview from the standalone OrgChart example.
    if (path !== 'usage/v1/orgchart/json') assert.ok(existsSync(join(folder, 'demo.html')), path);
    for (const [, file] of index.matchAll(/from ['"](\.\/[^'"]+)['"]/g)) {
      assert.ok(existsSync(join(folder, file)), join(path, file));
    }
  }
});

test('preview assets resolve consistently before and after the demo.html redirect', () => {
  const root = join(docs, 'static');
  for (const file of readdirSync(join(root, 'usage/v1'), { recursive: true }).filter((f) => f.endsWith('/demo.html'))) {
    const page = new URL(file, 'https://example.org/usage/v1/');
    const redirected = new URL('./demo/', page);
    const html = readFileSync(join(root, page.pathname), 'utf8');
    for (const [, asset] of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      if (asset.startsWith('#') || asset.startsWith('{{')) continue;
      const direct = new URL(asset, page);
      assert.equal(new URL(asset, redirected).href, direct.href, file + ' ' + asset);
      if (/^\/(usage|img|assets)\//.test(direct.pathname)) {
        assert.ok(existsSync(join(root, direct.pathname)), file + ' ' + asset);
      }
    }
  }
});

test('playground generator creates a nested WJ example and protects existing demos', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'wj-playground-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const generator = join(root, 'scripts/create-playground.mjs');
  mkdirSync(dirname(generator));
  copyFileSync(join(docs, 'scripts/create-playground.mjs'), generator);
  const run = (...args) => execFileSync(process.execPath, [generator, ...args], { stdio: 'pipe' });
  const folder = join(root, 'static/usage/v1/button/theming/custom');

  run('wje-button', 'theming/custom', '--css');
  assert.match(readFileSync(join(folder, 'demo.html'), 'utf8'), /<wje-button>/);
  assert.match(readFileSync(join(folder, 'index.md'), 'utf8'), /'example.css': styles/);
  assert.ok(existsSync(join(folder, 'styles.md')));
  assert.throws(() => run('wje-button', 'theming/custom'), /EEXIST/);
  assert.throws(() => run('wje-button', '../other'), /kebab-case/);
});
