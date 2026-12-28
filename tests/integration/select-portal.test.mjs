import assert from 'node:assert/strict';
import { resolve, sep } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium, webkit } from 'playwright';

const dist = fileURLToPath(new URL('../../dist', import.meta.url));
const origin = 'http://wje.test';

for (const engine of [chromium, webkit]) {
  /** Exercise native wheel handling below a modal, which setting scrollTop bypasses. */
  async function checkDialogWheel(t, { portaled, lazy }) {
    const browser = await engine.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 850, height: 800 } });
    page.setDefaultTimeout(12000);
    const requests = [];
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.pathname.endsWith('.svg')) {
        return route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' });
      }
      if (url.origin !== origin) return route.abort();
      if (url.pathname === '/') {
        return route.fulfill({ contentType: 'text/html', body: `
          <!doctype html><html lang="en-gb"><head>
            <link rel="stylesheet" href="/dist/light.css">
            <link rel="stylesheet" href="/dist/styles.css">
          </head><body></body></html>` });
      }
      if (url.pathname === '/options') {
        const number = Number(url.searchParams.get('page'));
        requests.push(number);
        const content = Array.from({ length: 30 }, (_, i) => ({ id: number * 30 + i, name: `Item ${number * 30 + i}` }));
        return route.fulfill({ json: { number, content, totalPages: 2 } });
      }
      if (url.pathname.startsWith('/dist/')) {
        const path = resolve(dist, url.pathname.slice('/dist/'.length));
        if (path.startsWith(dist + sep)) return route.fulfill({ path });
      }
      return route.fulfill({ status: 204 });
    });

    await page.goto(origin);
    await page.evaluate(async ({ portaled, lazy }) => {
      window.translations = new Map();
      await import('/dist/wje-master.js');
      const dialog = document.createElement('wje-dialog');
      dialog.classList.add('scroll-body');
      dialog.setAttribute('size', 'large');
      dialog.setAttribute('headline', 'New document');
      dialog.innerHTML = `
        <wje-input variant="standard" label="Name" required></wje-input>
        <wje-input variant="standard" label="Purpose"></wje-input>
        <wje-select variant="standard" label="Template" find max-height="250px"></wje-select>`;
      const select = dialog.querySelector('wje-select');
      if (portaled) select.setAttribute('portaled', 'dialog');
      if (lazy) {
        select.setAttribute('lazy', '');
        select.innerHTML = `<wje-options lazy url="/options" item-value="id" item-text="name"
          lazy-load-size="30" option-array-path="content"></wje-options>`;
      } else {
        for (let i = 0; i < 30; i++) {
          const option = document.createElement('wje-option');
          option.value = String(i);
          option.textContent = `Item ${i}`;
          select.append(option);
        }
      }
      document.body.append(dialog);
      await dialog.updateComplete;
      dialog.onOpen(new Event('open'));
    }, { portaled, lazy });

    await page.locator('wje-select [part="input-wrapper"]').click();
    const container = page.locator(portaled ? '[data-wje-select-portal]' : 'wje-select');
    const list = container.locator(lazy && !portaled ? 'wje-infinite-scroll' : '.list');
    const rows = container.locator('wje-option');
    await rows.nth(29).waitFor({ state: 'attached' });
    assert.equal(await page.locator('[data-wje-select-portal]').count(), portaled ? 1 : 0);
    await list.hover();
    const modal = await page.locator('wje-dialog dialog').boundingBox();
    const box = await list.boundingBox();
    assert.ok(box.y + box.height / 2 > modal.y + modal.height, 'pointer is below the dialog');
    await page.mouse.wheel(0, 700);
    if (lazy) await rows.nth(59).waitFor({ state: 'attached' });
    else await page.waitForFunction(() => document.querySelector('wje-select').list.scrollTop > 0);
    assert.ok(await list.evaluate((element) => element.scrollTop > 0));
    assert.deepEqual(requests, lazy ? [0, 1] : []);
    assert.equal(await rows.count(), lazy ? 60 : 30);
    await rows.nth(25).click();
    assert.deepEqual(await page.locator('wje-select').evaluate((select) => select.value), ['25']);
    assert.equal(await page.locator('wje-select wje-popup[active]').count(), 0);
  }

  for (const portaled of [false, true]) {
    const mode = portaled ? 'portaled' : 'inline';
    test(`${engine.name()} scrolls ${mode} options below a dialog with the wheel`,
      (t) => checkDialogWheel(t, { portaled, lazy: false }));
    test(`${engine.name()} loads the next ${mode} page below a dialog with the wheel`,
      (t) => checkDialogWheel(t, { portaled, lazy: true }));
  }
}
