import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const dist = fileURLToPath(new URL('../../dist', import.meta.url));
const docs = fileURLToPath(new URL('../../docs/static', import.meta.url));
const origin = 'http://wje.test';
const demo = '/usage/v1/universal-service/notifications/';
const { version } = JSON.parse(await readFile(new URL('../../package.json', import.meta.url), 'utf8'));
const cdn = `https://cdn.jsdelivr.net/npm/wj-elements@${version}/dist/`;
const snippet = await readFile(resolve(docs, `.${demo}javascript.md`), 'utf8');
const html = snippet.match(/```html\n([\s\S]+?)\n```/)[1];

/** Serve the real demo, its copyable HTML and the built library without external requests. */
async function serveExample(route) {
  const url = new URL(route.request().url());
  if (url.href === origin + demo + 'index.html') return route.fulfill({ contentType: 'text/html', body: html });
  const sources = [
    [cdn, dist],
    [origin + '/wje-elementy/', dist],
    [origin + '/usage/', resolve(docs, 'usage')],
  ];
  for (const [prefix, directory] of sources) {
    if (!url.href.startsWith(prefix)) continue;
    const path = resolve(directory, url.href.slice(prefix.length));
    if (path.startsWith(directory + sep)) return route.fulfill({ path, headers: { 'Access-Control-Allow-Origin': '*' } });
  }
  return route.abort();
}

for (const engine of [chromium, webkit]) {
  for (const file of ['demo.html', 'index.html']) {
    test(`${engine.name()} UniversalService notifications in ${file}`, async (t) => {
      const browser = await engine.launch();
      t.after(() => browser.close());
      const page = await browser.newPage();
      page.setDefaultTimeout(10000);
      await page.route('**/*', serveExample);
      await page.goto(origin + demo + file);

      for (const responseType of ['data', 'blob']) {
        if (responseType === 'blob') await page.getByText('Use blob response mode for JSON').click();
        for (const [response, color, message] of [
          ['success', 'success', 'Changes saved.'],
          ['warning', 'warning', 'Saved with a warning.'],
          ['error', 'danger', 'Changes could not be saved.'],
        ]) {
          await page.locator(`[data-response="${response}"]`).click();
          const output = page.locator('#result').filter({ hasText: `"response": "${response}"` });
          const result = JSON.parse(await output.textContent());
          assert.deepEqual(result.options, { responseType, notify: true });
          assert.equal(result.notifications, 1);
          if (response === 'error') {
            assert.equal(result.error, message);
            assert.equal(result.notified, true);
          } else {
            assert.deepEqual(result.data, { id: 42 });
          }
          const toast = page.locator('wje-toast[open]').last();
          assert.equal(await toast.getAttribute('color'), color);
          assert.equal(await toast.textContent(), message);
        }
      }

      await page.getByText('Enable notifications').click();
      await page.locator('[data-response="success"]').click();
      const output = page.locator('#result').filter({ hasText: '"notify": false' });
      const result = JSON.parse(await output.textContent());
      assert.equal(result.notifications, 0);
      assert.deepEqual(result.data, { id: 42 });
    });
  }
}
