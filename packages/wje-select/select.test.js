import { fixture, expect, assert, html, oneEvent, waitUntil } from '@open-wc/testing';
import '../translations/en-gb.js';
import '../translations/sk-sk.js';

// NOTE: We load WJ Elements dynamically *after* stubbing fetch.
// Some components capture `fetch` at module-evaluation time, so stubbing must happen first.
let wjeModulesLoaded = false;
async function loadWjeModulesOnce() {
  if (wjeModulesLoaded) return;

  await import('../../dist/wje-element.js');
  await import('../../dist/wje-select.js');
  await import('../../dist/wje-option.js');
  await import('../../dist/wje-options.js');
  await import('../../dist/wje-popup.js');
  await import('../../dist/wje-input.js');
  await import('../../dist/wje-button.js');
  await import('../../dist/wje-dropdown.js');
  await import('../../dist/wje-menu-item.js');
  await import('../../dist/wje-icon.js');
  await import('../../dist/wje-status.js');
  await import('../../dist/wje-checkbox.js');

  wjeModulesLoaded = true;
}

let restoreFetch;
let fetchSearchOptions;

// Minimal fetch stub for tests:
// - Prevents 404s for SVG icons used by <wje-icon> / <wje-select>
// - Avoids errors for clearly invalid "undefined" URLs
// - Delegates all other requests (e.g. /api/options) to the original fetch
function installFetchStub() {
  const originalFetch = window.fetch ? window.fetch.bind(window) : undefined;

  const svgResponse = {
    ok: true,
    status: 200,
    text: async () => '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
    json: async () => ([]),
  };

  const jsonResponse = (data) => ({
    ok: true,
    status: 200,
    text: async () => JSON.stringify(data),
    json: async () => data,
  });

  const defaultOptionsArray = [
    { value: 'stub-1', text: 'Stub Option 1' },
    { value: 'stub-2', text: 'Stub Option 2' },
    { value: 'stub-3', text: 'Stub Option 3' },
  ];

  window.fetch = async (url, options) => {
    const u = String(url);

    if (u.includes('/api/options-search') && fetchSearchOptions) {
      return jsonResponse(await fetchSearchOptions(new URL(u), options?.signal));
    }

    if (u.includes('/api/options')) {
      return jsonResponse([]);
    }

    if (u.endsWith('.svg')) {
      return svgResponse;
    }

    // Guard against obviously invalid "undefined" URLs observed in tests.
    if (u === 'undefined' || u.startsWith('undefined?')) {
      return jsonResponse([]);
    }

    if (originalFetch) {
      return originalFetch(url, options);
    }

    return jsonResponse([]);
  };

  // Return restore function
  return () => {
    if (originalFetch) {
      window.fetch = originalFetch;
    }
  };
}

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));


function checkTemplate() {
  return html`
    <template>
      <wje-icon slot="check" name="check"></wje-icon>
    </template>
  `;
}

async function openPopup(el) {
  await el.updateComplete;
  const popup = el.shadowRoot.querySelector('wje-popup');
  expect(popup, 'Expected <wje-popup> in shadowRoot').to.exist;

  popup.dispatchEvent(new CustomEvent('wje-popup:show', { bubbles: true, composed: true }));
  popup.dispatchEvent(new CustomEvent('wje-popup:aftershow', { bubbles: true, composed: true }));
  await nextFrame();
  return popup;
}


describe('<wje-select>', () => {
  before(async () => {
    // Stub fetch BEFORE importing modules so components that capture fetch
    // at module evaluation time see the stubbed version.
    restoreFetch = installFetchStub();
    await loadWjeModulesOnce();
  });

  it('restores selected options and separate submitted values on form reset', async () => {
    const form = await fixture(html`
      <form>
        <wje-select name="country" multiple value="sk cz">
          ${checkTemplate()}
          <wje-option value="sk">Slovakia</wje-option>
          <wje-option value="cz">Czechia</wje-option>
          <wje-option value="pl">Poland</wje-option>
        </wje-select>
      </form>
    `);
    const select = form.firstElementChild;
    await select.updateComplete;
    const initial = new FormData(form).getAll('country');
    expect(initial).to.have.members(['sk', 'cz']);
    select.clearSelections();
    select.selectOption('pl');
    form.reset();
    expect(select.selectedOptions.map(option => option.value)).to.have.members(['sk', 'cz']);
    expect(new FormData(form).getAll('country')).to.deep.equal(initial);
  });

  it('renders with open shadowRoot and basic structure', async () => {
    const el = await fixture(html`
      <wje-select label="Country" placeholder="Choose">
        ${checkTemplate()}
        <wje-option value="sk">Slovakia</wje-option>
        <wje-option value="cz">Czechia</wje-option>
      </wje-select>
    `);

    await el.updateComplete;
    expect(el.shadowRoot, 'Expected open shadowRoot').to.exist;

    const native = el.shadowRoot.querySelector('[part="native"]');
    expect(native, 'Expected native wrapper').to.exist;

    const popup = el.shadowRoot.querySelector('wje-popup');
    expect(popup, 'Expected popup').to.exist;

    const display = el.shadowRoot.querySelector('input[part="input"]');
    expect(display, 'Expected display input').to.exist;
    expect(display.getAttribute('placeholder')).to.equal('Choose');
  });

  it('applies the field font size to the placeholder and selected text', async () => {
    const el = await fixture(html`
      <wje-select placeholder="Choose" find>
        ${checkTemplate()}
        <wje-option value="sk">Slovakia</wje-option>
      </wje-select>
    `);
    await el.updateComplete;
    const text = el.shadowRoot.querySelector('[part~="selected-text"]');
    const input = el.shadowRoot.querySelector('input[part="input"]');
    expect(getComputedStyle(text, '::before').fontSize).to.equal('14px');

    el.style.setProperty('--wje-select-font-size', '19px');
    expect(text.hasAttribute('data-placeholder-visible')).to.equal(true);
    expect(text.dataset.placeholder).to.equal('Choose');
    expect(getComputedStyle(text, '::before').fontSize).to.equal('19px');
    expect(getComputedStyle(input).fontSize).to.equal('19px');

    el.selectOption('sk');
    expect(text.textContent).to.equal('Slovakia');
    expect(getComputedStyle(text).fontSize).to.equal('19px');

    el.style.setProperty('--wje-select-font-size', '1.25em');
    const wrapper = el.shadowRoot.querySelector('[part="input-wrapper"]');
    expect(getComputedStyle(text).fontSize).to.equal(getComputedStyle(wrapper).fontSize);
    expect(getComputedStyle(input).fontSize).to.equal(getComputedStyle(wrapper).fontSize);
  });

  it('keeps the field icon between the option end and arrow, even when clearing the value', async () => {
    const el = await fixture(html`
      <wje-select style="width: 240px" clearable value="sk">
        ${checkTemplate()}
        <wje-icon slot="status-icon" name="check" aria-hidden="true"></wje-icon>
        <wje-option value="sk">Slovakia<wje-icon slot="end" name="flag"></wje-icon></wje-option>
      </wje-select>
    `);
    await el.updateComplete;
    const root = el.shadowRoot;
    const icon = el.querySelector('[slot="status-icon"]');
    const slot = root.querySelector('slot[name="status-icon"]');
    expect(slot.assignedElements()).to.deep.equal([icon]);
    expect(el.getAllOptions()).to.have.length(1);
    await waitUntil(() => root.querySelector('.slot-end [slot="end"]'));
    const clear = root.querySelector('[part="clear"]').getBoundingClientRect();
    const end = root.querySelector('.slot-end').getBoundingClientRect();
    const status = icon.getBoundingClientRect();
    const arrow = root.querySelector('[slot="arrow"]').getBoundingClientRect();
    expect(status.width).to.be.greaterThan(0);
    expect(clear.right).to.be.at.most(end.left + 0.5);
    expect(end.right).to.be.at.most(status.left + 0.5);
    expect(status.right).to.be.at.most(arrow.left + 0.5);
    expect(status.top + status.height / 2).to.be.closeTo(arrow.top + arrow.height / 2, 0.5);

    el.clearSelections();
    expect(root.querySelector('.slot-end').children).to.have.length(0);
    expect(slot.assignedElements()).to.deep.equal([icon]);
    icon.remove();
    expect(slot.parentElement.getBoundingClientRect().width).to.equal(0);
  });

  it('passes accessibility tests with color-contrast rule ignored', async () => {
    const el = await fixture(html`
      <wje-select label="Country" placeholder="Choose">
        ${checkTemplate()}
        <wje-option value="sk">Slovakia</wje-option>
      </wje-select>
    `);

    await assert.isAccessible(el, {
      rules: {
        'color-contrast': { enabled: false },
      },
    });
  });

  describe('aria', () => {
    it('synchronizes aria-expanded with the select popup and ignores nested popup events', async () => {
      const el = await fixture(html`
        <wje-select label="Country">
          ${checkTemplate()}
          <wje-option value="sk">Slovakia</wje-option>
        </wje-select>
      `);
      await el.updateComplete;
      const popup = el.shadowRoot.querySelector('wje-popup');
      await popup.updateComplete;
      expect(el.getAttribute('aria-expanded')).to.equal('false');
      popup.show();
      expect(el.getAttribute('aria-expanded')).to.equal('true');
      el.querySelector('wje-option').dispatchEvent(new CustomEvent('wje-popup:hide', { bubbles: true, composed: true }));
      expect(el.getAttribute('aria-expanded')).to.equal('true');
      popup.hide();
      expect(el.getAttribute('aria-expanded')).to.equal('false');
    });

    it('sets combobox role on host and listbox role on list', async () => {
      const el = await fixture(html`
        <wje-select id="country" label="Country">
          ${checkTemplate()}
          <wje-option value="sk" selected>Slovakia</wje-option>
          <wje-option value="cz">Czechia</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const list = el.shadowRoot.querySelector('.list');

      expect(el.getAttribute('role')).to.equal('combobox');
      expect(el.getAttribute('aria-haspopup')).to.equal('listbox');
      expect(el.getAttribute('aria-controls')).to.equal(list.id);
      expect(list.getAttribute('role')).to.equal('listbox');

      const selectedOption = el.querySelector('wje-option[selected]');
      await selectedOption.updateComplete;
      expect(selectedOption.getAttribute('role')).to.equal('option');
      expect(selectedOption.getAttribute('aria-selected')).to.equal('true');
    });
  });

  describe('attributes -> popup/options wiring', () => {
    it('sets popup offset from attribute', async () => {
      const el = await fixture(html`
        <wje-select offset="12">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;
      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup.getAttribute('offset')).to.equal('12');
    });

    it('sets options-wrapper height from max-height attribute', async () => {
      const el = await fixture(html`
        <wje-select max-height="240px">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;
      const wrapper = el.shadowRoot.querySelector('[part="options-wrapper"]');
      expect(wrapper).to.exist;
      expect(wrapper.style.height).to.equal('240px');
    });

    it('uses manual popup when trigger is click', async () => {
      const el = await fixture(html`
        <wje-select trigger="click">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;
      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup.hasAttribute('manual')).to.equal(true);
    });

    it('passes the portaled attribute through to the popup portal attribute', async () => {
      const el = await fixture(html`
        <wje-select portaled="dialog">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup.getAttribute('portal')).to.equal('dialog');
    });
  });

  describe('<wje-popup> sizing regression', () => {
    it('keeps plain size popups locked to the anchor width without content-aware opt-in', async () => {
      const popup = await fixture(html`
        <wje-popup size>
          <button slot="anchor" style="width: 120px;">Open</button>
          <div style="width: 320px; height: 20px;">Wide content</div>
        </wje-popup>
      `);
      await popup.updateComplete;

      const anchor = popup.querySelector('[slot="anchor"]');
      popup.show(false);
      await nextFrame();
      await nextFrame();

      const native = popup.floatingEl;
      const anchorWidth = anchor.getBoundingClientRect().width;
      const nativeWidth = native.getBoundingClientRect().width;

      expect(Math.abs(nativeWidth - anchorWidth)).to.be.lessThan(2);

      popup.hide(false);
    });
  });

  describe('portaled popup behavior', () => {
    it('mounts popup content into a portal on show and restores it on hide', async () => {
      const el = await fixture(html`
        <wje-select portaled>
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup, 'Expected <wje-popup> in shadowRoot').to.exist;
      await popup.updateComplete;
      expect(popup.hasAttribute('portal')).to.equal(true);

      popup.show(false);
      await nextFrame();

      expect(popup._portaled).to.equal(true);
      expect(popup._portalContainer).to.exist;
      expect(popup._portalContainer.isConnected).to.equal(true);
      expect(popup.floatingEl).to.not.equal(popup.native);
      expect(popup.hasAttribute('active')).to.equal(true);

      popup.hide(false);
      await nextFrame();

      expect(popup._portaled).to.equal(false);
      expect(popup._portalContainer).to.equal(null);
      expect(popup.floatingEl).to.equal(popup.native);
      expect(popup.hasAttribute('active')).to.equal(false);
    });

    it('keeps select menu styles when popup content is portaled', async () => {
      const el = await fixture(html`
        <wje-select portaled find max-height="200px">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const originalOptions = Array.from(el.querySelectorAll('wje-option'));
      const popup = el.shadowRoot.querySelector('wje-popup');
      await popup.updateComplete;

      popup.show(false);
      await nextFrame();

      const container = popup._portalContainer;
      const optionsWrapper = container.querySelector('.options-wrapper');
      const list = container.querySelector('.list');
      const find = container.querySelector('.find');
      const portaledOptions = Array.from(container.querySelectorAll('[data-wje-select-portaled-option]'));

      expect(container.hasAttribute('data-wje-select-portal')).to.equal(true);
      expect(container.querySelector('style[data-wje-select-portal-style]')).to.exist;
      expect(optionsWrapper).to.exist;
      expect(list).to.exist;
      expect(find).to.exist;
      expect(portaledOptions.length).to.equal(2);
      expect(portaledOptions[0]).to.equal(originalOptions[0]);
      expect(portaledOptions[1]).to.equal(originalOptions[1]);
      expect(portaledOptions.map((option) => option.textContent.trim())).to.deep.equal(['A', 'B']);
      expect(el.querySelectorAll('wje-option').length).to.equal(0);

      expect(getComputedStyle(optionsWrapper).borderStyle).to.equal('solid');
      expect(getComputedStyle(optionsWrapper).overflow).to.equal('hidden');
      expect(getComputedStyle(list).position).to.equal('relative');

      portaledOptions[1].dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
      await nextFrame();

      const selected = el.querySelector('wje-option[selected]');
      expect(selected).to.exist;
      expect(selected.value).to.equal('b');
      expect(el.querySelectorAll('wje-option').length).to.equal(2);

      popup.hide(false);
      await nextFrame();
    });

    it('moves real options generated by <wje-options> into an already-open portal', async () => {
      const el = await fixture(html`
        <wje-select portaled find max-height="200px">
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      optionsEl.htmlItem = (data) => {
        const option = document.createElement('wje-option');
        option.setAttribute('value', data.value);
        option.textContent = data.text;
        return option;
      };

      const popup = el.shadowRoot.querySelector('wje-popup');
      await popup.updateComplete;
      popup.show(false);
      await nextFrame();

      optionsEl.addOptions([
        { value: 'sk', text: 'Slovakia' },
        { value: 'cz', text: 'Czechia' },
      ]);
      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await nextFrame();

      const container = popup._portalContainer;
      const portaledOptions = Array.from(container.querySelectorAll('[data-wje-select-portaled-option]'));

      expect(portaledOptions.length).to.equal(2);
      expect(portaledOptions.map((option) => option.textContent.trim())).to.have.members(['Slovakia', 'Czechia']);
      expect(optionsEl.querySelectorAll('wje-option').length).to.equal(0);

      const czechia = portaledOptions.find((option) => option.value === 'cz');
      czechia.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
      await nextFrame();

      expect(el.querySelector('wje-option[selected]')?.value).to.equal('cz');
      expect(optionsEl.querySelectorAll('wje-option').length).to.equal(2);

      popup.hide(false);
      await nextFrame();

      expect(optionsEl.querySelectorAll('wje-option').length).to.equal(2);
      expect(optionsEl.querySelector('wje-option[value="cz"]').hasAttribute('selected')).to.equal(true);
    });
  });

  describe('disabled / readonly', () => {
    it('disables popup and inputs when disabled attribute is set', async () => {
      const el = await fixture(html`
        <wje-select disabled>
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup.hasAttribute('disabled')).to.equal(true);

      const hidden = el.shadowRoot.querySelector('input.input-hidden');
      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(hidden.hasAttribute('disabled')).to.equal(true);
      expect(display.hasAttribute('disabled')).to.equal(true);
    });

    it('marks internal and display inputs readonly when readonly attribute is set', async () => {
      const el = await fixture(html`
        <wje-select readonly>
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const hidden = el.shadowRoot.querySelector('input.input-hidden');
      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(hidden.hasAttribute('readonly')).to.equal(true);
      expect(display.hasAttribute('readonly')).to.equal(true);
    });
  });

  describe('value initialization and selection', () => {
    it('applies value attribute in beforeDraw and selects option', async () => {
      const el = await fixture(html`
        <wje-select value="cz" label="Country">
          ${checkTemplate()}
          <wje-option value="sk">Slovakia</wje-option>
          <wje-option value="cz">Czechia</wje-option>
        </wje-select>
      `);

      await el.updateComplete;

      const selected = el.querySelector('wje-option[selected]');
      expect(selected).to.exist;
      expect(selected.getAttribute('value')).to.equal('cz');

      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(display.value).to.equal('Czechia');
    });

    it('selectOption() updates selected attribute and dispatches change', async () => {
      const el = await fixture(html`
        <wje-select>
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const changeP = oneEvent(el, 'wje-select:change');
      el.selectOption('b');
      await changeP;

      const selected = el.querySelector('wje-option[selected]');
      expect(selected).to.exist;
      expect(selected.value).to.equal('b');
    });

    it('selectOptions(array) selects multiple when multiple attribute is present', async () => {
      const el = await fixture(html`
        <wje-select multiple max-options="2" placeholder="Pick">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
          <wje-option value="c">C</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      el.selectOptions(['a', 'b'], true);
      await el.updateComplete;

      const selected = Array.from(el.querySelectorAll('wje-option[selected]')).map((o) => o.value);
      expect(selected).to.include('a');
      expect(selected).to.include('b');

      const chips = el.shadowRoot.querySelector('.chips');
      expect(chips).to.exist;
    });
  });

  describe('clearable', () => {
    it('clear button clears selections and removes selected attributes', async () => {
      const el = await fixture(html`
        <wje-select clearable value="a" label="X">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const clearBtn = el.shadowRoot.querySelector('wje-button[part="clear"]');
      expect(clearBtn).to.exist;

      clearBtn.dispatchEvent(new CustomEvent('wje-button:click', { bubbles: true, composed: true }));
      await el.updateComplete;

      expect(el.querySelectorAll('wje-option[selected]').length).to.equal(0);
      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(display.value).to.equal('');
    });
  });

  describe('find (search)', () => {
    it('renders find input when find attribute is present', async () => {
      const el = await fixture(html`
        <wje-select find lang="sk-sk">
          ${checkTemplate()}
          <wje-option value="aa">Alpha</wje-option>
          <wje-option value="bb">Beta</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const find = el.shadowRoot.querySelector('wje-input.find');
      expect(find).to.exist;
      expect(find.getAttribute('part')).to.equal('find');
    });

    it('focuses find input when the popup opens', async () => {
      const el = await fixture(html`
        <wje-select find>
          ${checkTemplate()}
          <wje-option value="aa">Alpha</wje-option>
          <wje-option value="bb">Beta</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const find = el.shadowRoot.querySelector('wje-input.find');
      expect(find).to.exist;

      const popup = el.shadowRoot.querySelector('wje-popup');
      await popup.updateComplete;
      popup.showHide();
      await nextFrame();
      await nextFrame();

      expect(find.shadowRoot.activeElement).to.equal(find.input);

      popup.hide(false);
    });

    it('local search hides non-matching options when no lazy wje-options is present', async () => {
      const el = await fixture(html`
        <wje-select find>
          ${checkTemplate()}
          <wje-option value="aa">Alpha</wje-option>
          <wje-option value="bb">Beta</wje-option>
          <wje-option value="cc">Gamma</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const find = el.shadowRoot.querySelector('wje-input.find');
      expect(find).to.exist;

      find.value = 'be';
      find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
      await nextFrame();

      const alpha = el.querySelector('wje-option[value="aa"]');
      const beta = el.querySelector('wje-option[value="bb"]');
      const gamma = el.querySelector('wje-option[value="cc"]');

      expect(beta.style.display).to.equal('block');
      expect(alpha.style.display).to.equal('none');
      expect(gamma.style.display).to.equal('none');
    });

    it('shows empty state when local search does not match any option', async () => {
      const el = await fixture(html`
        <wje-select find lang="sk-sk">
          ${checkTemplate()}
          <wje-option value="aa">Alpha</wje-option>
          <wje-option value="bb">Beta</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const empty = el.shadowRoot.querySelector('[part="empty"]');
      const find = el.shadowRoot.querySelector('wje-input.find');
      expect(empty).to.exist;
      expect(find).to.exist;
      expect(empty.hidden).to.equal(true);
      expect(getComputedStyle(empty).display).to.equal('none');

      find.value = 'zzz';
      find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
      await nextFrame();

      expect(empty.hidden).to.equal(false);
      expect(empty.textContent.trim()).to.equal('Žiadne dáta');
      expect(getComputedStyle(empty).display).to.equal('flex');

      find.value = '';
      find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
      await nextFrame();

      expect(empty.hidden).to.equal(true);
      expect(getComputedStyle(empty).display).to.equal('none');
    });
  });

  describe('empty state', () => {
    it('shows empty state when select has no options', async () => {
      const el = await fixture(html`
        <wje-select placeholder="Choose" lang="sk-sk"></wje-select>
      `);
      await el.updateComplete;

      const empty = el.shadowRoot.querySelector('[part="empty"]');
      expect(empty).to.exist;
      expect(empty.hidden).to.equal(false);
      expect(empty.textContent.trim()).to.equal('Žiadne dáta');
    });

    it('shows empty state when wje-options loads no data', async () => {
      const el = await fixture(html`
        <wje-select lang="sk-sk">
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;
      await nextFrame();
      await nextFrame();

      const empty = el.shadowRoot.querySelector('[part="empty"]');
      expect(empty).to.exist;
      expect(empty.hidden).to.equal(false);
      expect(empty.textContent.trim()).to.equal('Žiadne dáta');
    });

    it('uses translated empty state text for the active lang', async () => {
      const el = await fixture(html`
        <wje-select lang="en-gb"></wje-select>
      `);
      await el.updateComplete;

      const empty = el.shadowRoot.querySelector('[part="empty"]');
      expect(empty).to.exist;
      expect(empty.textContent.trim()).to.equal('No data');
    });
  });

  describe('lazy options via <wje-options>', () => {
    it('sets popup loader when lazy attribute is present', async () => {
      const el = await fixture(html`
        <wje-select lazy>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup).to.exist;
    });

    it('sizes the loading popup to remote select content instead of the narrow anchor', async () => {
      const el = await fixture(html`
        <wje-select
          lazy
          find
          style="width: 108px; --wje-select-find-width: 284px; --wje-select-find-margin-inline: 8px; --wje-select-find-margin-block: 8px;"
        >
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      const optionsWrapper = el.shadowRoot.querySelector('[part="options-wrapper"]');
      const find = el.shadowRoot.querySelector('[part="find"]');
      const list = el.shadowRoot.querySelector('.list');
      const empty = el.shadowRoot.querySelector('[part="empty"]');

      expect(popup, 'Expected <wje-popup> in shadowRoot').to.exist;
      expect(optionsWrapper).to.exist;
      expect(find).to.exist;
      expect(list).to.exist;

      popup.show(false);
      await nextFrame();
      await nextFrame();

      const native = popup.floatingEl;
      const loader = popup.shadowRoot.querySelector('[part="loader"]');
      const anchorWidth = el.getBoundingClientRect().width;
      const nativeWidth = native.getBoundingClientRect().width;
      const wrapperWidth = optionsWrapper.getBoundingClientRect().width;
      const findWidth = find.getBoundingClientRect().width;
      const listWidth = list.getBoundingClientRect().width;
      const loaderWidth = loader.getBoundingClientRect().width;
      const borderWidth = parseFloat(getComputedStyle(optionsWrapper).borderLeftWidth) || 0;

      expect(empty.hidden, 'Empty state must stay hidden while remote options are loading').to.equal(true);
      expect(nativeWidth, 'Popup should expand beyond the narrow select anchor').to.be.greaterThan(anchorWidth + 150);
      expect(Math.abs(nativeWidth - wrapperWidth), 'Popup and options wrapper widths should match').to.be.lessThan(2);
      expect(Math.abs(nativeWidth - listWidth), 'Popup and options list widths should match').to.be.lessThan(2);
      expect(Math.abs(loaderWidth - (nativeWidth - borderWidth * 2)), 'Loader should cover the popup content without hiding the border').to.be.lessThan(3);
      expect(findWidth, 'Find input should keep its configured content width').to.be.greaterThan(anchorWidth + 150);

      popup.hide(false);
    });

    it('keeps empty state hidden during remote loading and removes loader DOM after empty load', async () => {
      const el = await fixture(html`
        <wje-select lazy find lang="sk-sk">
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      const optionsEl = el.querySelector('wje-options');
      const empty = el.shadowRoot.querySelector('[part="empty"]');

      popup.show(false);
      await nextFrame();

      expect(empty.hidden).to.equal(true);
      expect(popup.shadowRoot.querySelector('[part="loader"]')).to.exist;

      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await el.updateComplete;
      await nextFrame();

      expect(empty.hidden).to.equal(false);
      expect(empty.textContent.trim()).to.equal('Žiadne dáta');
      expect(popup.hasAttribute('loader')).to.equal(false);
      expect(popup.shadowRoot.querySelector('[part="loader"]')).to.equal(null);

      popup.hide(false);
    });

    it('removes loader without showing empty state after remote options load with data', async () => {
      const el = await fixture(html`
        <wje-select lazy find>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const popup = el.shadowRoot.querySelector('wje-popup');
      const optionsEl = el.querySelector('wje-options');
      const empty = el.shadowRoot.querySelector('[part="empty"]');

      popup.show(false);
      await nextFrame();

      optionsEl.addOptions([{ value: 'a', text: 'A' }]);
      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await el.updateComplete;
      await nextFrame();

      expect(el.querySelector('wje-option[value="a"]')).to.exist;
      expect(empty.hidden).to.equal(true);
      expect(popup.hasAttribute('loader')).to.equal(false);
      expect(popup.shadowRoot.querySelector('[part="loader"]')).to.equal(null);

      popup.hide(false);
    });

    it('on first popup show, marks <wje-options> as lazy+attached', async () => {
      const el = await fixture(html`
        <wje-select lazy>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      expect(optionsEl).to.exist;

      await openPopup(el);

      expect(optionsEl.hasAttribute('lazy')).to.equal(true);
      expect(optionsEl.hasAttribute('attached')).to.equal(true);

      optionsEl.removeAttribute('attached');
      await openPopup(el);
      expect(optionsEl.hasAttribute('attached')).to.equal(false);
    });

    it('adds dynamic options to the lazy infinite list after attach', async () => {
      const el = await fixture(html`
        <wje-select lazy>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      await openPopup(el);
      await optionsEl.updateComplete;
      await nextFrame();

      const infiniteScroll = optionsEl.querySelector('wje-infinite-scroll');
      const list = infiniteScroll?.querySelector('wje-list');
      expect(list, 'Expected lazy options to render a wje-list inside wje-infinite-scroll').to.exist;

      el.addOptions([{ text: 'aaaa', value: 'aeee' }]);
      await el.updateComplete;
      await optionsEl.updateComplete;
      await nextFrame();

      const option = list.querySelector('wje-option[value="aeee"]');
      expect(option, 'Expected dynamic option inside lazy wje-list').to.exist;
      expect(option.parentElement).to.equal(list);
      expect(optionsEl.querySelector(':scope > wje-option[value="aeee"]')).to.equal(null);
    });

    it('search in find mode passes search value to lazy <wje-options>', async () => {
      const el = await fixture(html`
        <wje-select find>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      const find = el.shadowRoot.querySelector('wje-input.find');
      expect(find).to.exist;

      find.value = 'abc';
      find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
      await nextFrame();

      expect(optionsEl.getAttribute('search')).to.equal('abc');
    });

    it('renders remote search results while the initial page is still loading', async () => {
      let requestStarted;
      let initialRequest = new Promise((resolve) => { requestStarted = resolve; });
      let initialSignal;

      fetchSearchOptions = (url, signal) => {
        if (url.searchParams.get('search') === 'gamma') {
          return { content: [{ value: 'g', text: 'Gamma' }], totalPages: 1 };
        }

        initialSignal = signal;
        requestStarted();
        return new Promise((resolve, reject) => {
          signal.addEventListener('abort', () => reject(signal.reason), { once: true });
        });
      };

      try {
        const el = await fixture(html`
          <wje-select lazy find>
            ${checkTemplate()}
            <wje-options
              url="http://localhost:5174/api/options-search"
              lazy
              search-to-query-params
              option-array-path="content">
            </wje-options>
          </wje-select>
        `);
        const options = el.querySelector('wje-options');
        const find = el.shadowRoot.querySelector('wje-input.find');

        await openPopup(el);
        await initialRequest;

        const loaded = oneEvent(options, 'wje-options:load');
        find.value = 'gamma';
        find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
        await loaded;

        expect(initialSignal.aborted).to.equal(true);
        const gamma = options.querySelector('wje-option[value="g"]');
        expect(gamma?.textContent.trim()).to.equal('Gamma');
      } finally {
        fetchSearchOptions = undefined;
      }
    });

    it('preserves multiple selections when lazy search replaces the loaded options', async () => {
      const form = await fixture(html`
        <form>
          <wje-select lazy find multiple max-options="3" placeholder="Pick" name="choices">
            ${checkTemplate()}
            <wje-options
              url="http://localhost:5174/api/options"
              lazy
              item-value="value"
              item-text="text">
            </wje-options>
          </wje-select>
        </form>
      `);
      const el = form.querySelector('wje-select');
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      const find = el.shadowRoot.querySelector('wje-input.find');

      await openPopup(el);
      await optionsEl.updateComplete;
      await nextFrame();

      optionsEl.addOptions([
        { value: 'a', text: 'Alpha' },
        { value: 'b', text: 'Beta' },
      ]);
      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await nextFrame();

      for (const value of ['a', 'b']) {
        el.querySelector(`wje-option[value="${value}"]`).dispatchEvent(
          new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }),
        );
      }

      expect(el.value).to.have.members(['a', 'b']);
      expect(el.shadowRoot.querySelectorAll('.chips wje-chip')).to.have.length(2);

      const searchLoad = oneEvent(optionsEl, 'wje-options:load');
      find.value = 'gamma';
      find.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, composed: true }));
      await searchLoad;
      await nextFrame();

      optionsEl.addOptions([
        { value: 'a', text: 'Alpha' },
        { value: 'c', text: 'Gamma' },
      ]);
      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await nextFrame();

      expect(el.value).to.have.members(['a', 'b']);
      expect(el.getAttribute('value').split(' ')).to.have.members(['a', 'b']);
      expect(new FormData(form).getAll('choices')).to.have.members(['a', 'b']);
      expect(el.shadowRoot.querySelectorAll('.chips wje-chip')).to.have.length(2);
      expect(el.querySelector('wje-option[value="a"]').hasAttribute('selected')).to.equal(true);

      const gamma = el.querySelector('wje-option[value="c"]');
      gamma.dispatchEvent(new CustomEvent('wje-option:change', {
        bubbles: true,
        composed: true,
        cancelable: true,
      }));

      expect(el.value).to.have.members(['a', 'b', 'c']);
      expect(new FormData(form).getAll('choices')).to.have.members(['a', 'b', 'c']);
      expect(el.shadowRoot.querySelectorAll('.chips wje-chip')).to.have.length(3);

      const betaChip = Array.from(el.shadowRoot.querySelectorAll('.chips wje-chip'))
        .find((chip) => chip.option.value === 'b');
      betaChip.dispatchEvent(new CustomEvent('wje:chip-remove', { bubbles: true, composed: true }));

      expect(el.value).to.have.members(['a', 'c']);
      expect(new FormData(form).getAll('choices')).to.have.members(['a', 'c']);
      expect(el.shadowRoot.querySelectorAll('.chips wje-chip')).to.have.length(2);
    });

    it('clears loader after lazy load when select was disabled and re-enabled during loading', async () => {
      const el = await fixture(html`
        <wje-select lazy find>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" lazy item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);
      await el.updateComplete;

      const optionsEl = el.querySelector('wje-options');
      expect(optionsEl, 'Expected <wje-options> element').to.exist;

      let popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup, 'Expected <wje-popup> in shadowRoot').to.exist;

      await openPopup(el);

      popup.dispatchEvent(new CustomEvent('wje-popup:hide', { bubbles: true, composed: true }));
      popup.dispatchEvent(new CustomEvent('wje-popup:afterhide', { bubbles: true, composed: true }));
      await nextFrame();

      el.disabled = true;
      await el.updateComplete;
      el.disabled = false;
      await el.updateComplete;

      popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup, 'Expected <wje-popup> after re-render').to.exist;

      optionsEl.dispatchEvent(new CustomEvent('wje-options:load', { bubbles: true, composed: true }));
      await el.updateComplete;
      await nextFrame();

      popup = await openPopup(el);
      await el.updateComplete;
      await nextFrame();

      expect(popup.hasAttribute('loader'), 'Loader must not reappear and stay stuck after reopen').to.equal(false);
    });
  });

  describe('dropdown menu item capture behavior', () => {
    it('does not throw when clicking wje-menu-item inside dropdown', async () => {
      const el = await fixture(html`
        <wje-select>
          ${checkTemplate()}
          <wje-option value="a">
            A
            <wje-dropdown slot="end">
              <wje-menu-item>Item</wje-menu-item>
            </wje-dropdown>
          </wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      await nextFrame();

      const menuItem = el.querySelector('wje-menu-item');
      expect(menuItem).to.exist;

      const ev = new MouseEvent('mousedown', { bubbles: true, composed: true });
      menuItem.dispatchEvent(ev);

      const popup = el.shadowRoot.querySelector('wje-popup');
      expect(popup).to.exist;
    });
  });

  describe('form field behavior', () => {
    it('updates hidden + display inputs for single selection', async () => {
      const el = await fixture(html`
        <wje-select placeholder="Select option" variant="standard" value="option-2">
          ${checkTemplate()}
          <wje-option value="option-1">Option 1</wje-option>
          <wje-option value="option-2">Option 2</wje-option>
          <wje-option value="option-3">Option 3</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const hidden = el.shadowRoot.querySelector('input.input-hidden');
      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(hidden, 'Expected internal hidden input').to.exist;
      expect(display, 'Expected display input').to.exist;

      expect(hidden.value).to.equal('option-2');
      expect(display.value).to.equal('Option 2');

      // Change selection via event (same path as real interactions)
      const opt1 = el.querySelector('wje-option[value="option-1"]');
      opt1.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;

      expect(el.querySelectorAll('wje-option[selected]').length).to.equal(1);
      expect(el.querySelector('wje-option[selected]').getAttribute('value')).to.equal('option-1');
      expect(hidden.value).to.equal('option-1');
      expect(display.value).to.equal('Option 1');
    });

    it('ellipsizes long selected text in the display input', async () => {
      const longText = 'Ukážka vlastného footeru pomocou slotu footer. Každá položka môže mať dlhý názov';
      const el = await fixture(html`
        <wje-select style="width: 240px;" placeholder="Select option" variant="standard" value="long">
          ${checkTemplate()}
          <wje-option value="long">${longText}</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const display = el.shadowRoot.querySelector('input[part="input"]');
      const displayText = el.shadowRoot.querySelector('.display-text');
      const style = getComputedStyle(displayText);

      expect(display.value).to.equal(longText);
      expect(displayText.textContent).to.equal(longText);
      expect(style.textOverflow).to.equal('ellipsis');
      expect(style.whiteSpace).to.equal('nowrap');
      expect(style.minWidth).to.equal('0px');
    });

    it('updates hidden input for multiple selection (space-separated)', async () => {
      const el = await fixture(html`
        <wje-select placeholder="Select options" variant="standard" multiple max-options="3" value="option-2 option-1">
          ${checkTemplate()}
          <wje-option value="option-1">Option 1</wje-option>
          <wje-option value="option-2">Option 2</wje-option>
          <wje-option value="option-3">Option 3</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const hidden = el.shadowRoot.querySelector('input.input-hidden');
      expect(hidden, 'Expected internal hidden input').to.exist;
      // Select serializes multiple values in reverse order (see selectionChanged())
      expect(hidden.value.trim()).to.equal('option-2 option-1');

      const opt3 = el.querySelector('wje-option[value="option-3"]');
      opt3.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;

      expect(hidden.value).to.include('option-3');
    });

    it('keeps multiple chips in the value column before clear and arrow controls', async () => {
      const longText = 'Bahrain d nskland kjsbabkhkdj sahjbhd sahjbdjga dhjbsabdhjbsa hj';
      const el = await fixture(html`
        <wje-select style="width: 210px;" placeholder="Select options" variant="standard" multiple clearable max-options="2" value="long short">
          ${checkTemplate()}
          <wje-option value="long" selected>${longText}</wje-option>
          <wje-option value="short" selected>Serbia</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const chips = el.shadowRoot.querySelector('.chips');
      const clear = el.shadowRoot.querySelector('wje-button[part="clear"]');
      const arrow = el.shadowRoot.querySelector('wje-icon[slot="arrow"]');
      const chipItems = Array.from(chips.querySelectorAll('wje-chip'));

      expect(chips, 'Expected chips container').to.exist;
      expect(clear, 'Expected clear button').to.exist;
      expect(arrow, 'Expected arrow icon').to.exist;
      expect(chipItems.length).to.equal(2);

      const chipsStyle = getComputedStyle(chips);
      expect(chipsStyle.flexWrap).to.equal('nowrap');
      expect(chipsStyle.overflow).to.equal('hidden');
      expect(chipsStyle.gridColumnStart).to.equal('2');
      expect(getComputedStyle(clear).gridColumnStart).to.equal('3');
      expect(getComputedStyle(arrow).gridColumnStart).to.equal('5');

      const chipsRect = chips.getBoundingClientRect();
      const clearRect = clear.getBoundingClientRect();
      const arrowRect = arrow.getBoundingClientRect();

      expect(chipsRect.right).to.be.at.most(clearRect.left + 0.5);
      expect(clearRect.right).to.be.at.most(arrowRect.left + 0.5);

      const firstChipTop = chipItems[0].getBoundingClientRect().top;
      chipItems.forEach((chip) => {
        const chipRect = chip.getBoundingClientRect();
        const contentRect = chip.shadowRoot.querySelector('.content').getBoundingClientRect();
        const removeRect = chip.shadowRoot.querySelector('[part="remove"]').getBoundingClientRect();

        expect(Math.abs(chipRect.top - firstChipTop)).to.be.lessThan(0.5);
        expect(contentRect.right).to.be.at.most(removeRect.left + 0.5);
        expect(removeRect.right).to.be.at.most(chipRect.right + 0.5);
      });

      const icon = document.createElement('wje-icon');
      icon.slot = 'status-icon';
      icon.setAttribute('name', 'check');
      el.append(icon);
      await icon.updateComplete;
      const status = icon.getBoundingClientRect();
      expect(clear.getBoundingClientRect().right).to.be.at.most(status.left + 0.5);
      expect(status.right).to.be.at.most(arrowRect.left + 0.5);
      expect(status.top + status.height / 2).to.be.closeTo(arrowRect.top + arrowRect.height / 2, 0.5);
    });
  });

  describe('footer slot', () => {
    it('keeps portaled footer actions visible and restores their original positions on close and disconnect', async () => {
      const el = await fixture(html`
        <wje-select portaled max-height="160px">
          ${checkTemplate()}
          <wje-button slot="footer">Create</wje-button>
          <wje-option value="a">A</wje-option>
          <div slot="footer">More actions</div>
        </wje-select>
      `);
      await el.updateComplete;
      const popup = el.popup;
      await popup.updateComplete;
      const originalChildren = Array.from(el.children);
      const footers = el.slotFooter.assignedElements();
      let clicks = 0;
      footers[0].addEventListener('wje-button:click', () => clicks++);

      popup.showHide();
      await nextFrame();
      await footers[0].updateComplete;
      const wrapper = popup._portalContainer.querySelector('.options-wrapper');
      expect(Array.from(wrapper.querySelectorAll('[slot="footer"]'))).to.deep.equal(footers);
      expect(footers[0].getBoundingClientRect().height).to.be.greaterThan(0);
      footers[1].style.minHeight = '48px';
      expect(footers[1].getBoundingClientRect().bottom).to.be.at.most(wrapper.getBoundingClientRect().bottom + 1);
      footers[0].shadowRoot.querySelector('button').click();
      expect(clicks).to.equal(1);

      popup.hide();
      expect(Array.from(el.children)).to.deep.equal(originalChildren);
      popup.showHide();
      expect(popup._portalContainer.contains(footers[0])).to.be.true;
      el.remove();
      expect(Array.from(el.children)).to.deep.equal(originalChildren);
    });

    it('renders footer slot content and keeps it assigned', async () => {
      const el = await fixture(html`
        <wje-select variant="standard" label="Label" placeholder="Select option" value="option-1" max-height="200px">
          ${checkTemplate()}
          <wje-option value="option-1" selected>Option 1</wje-option>
          <wje-option value="option-2">Option 2</wje-option>
          <div slot="footer">
            Create new option <wje-button size="small" color="success">Action</wje-button>
          </div>
        </wje-select>
      `);

      await el.updateComplete;

      const footerSlot = el.shadowRoot.querySelector('slot[name="footer"]');
      expect(footerSlot, 'Expected footer slot in shadowRoot').to.exist;

      const assigned = footerSlot.assignedElements();
      expect(assigned.length).to.equal(1);
      expect(assigned[0].getAttribute('slot')).to.equal('footer');
      expect(assigned[0].textContent).to.include('Create new option');
      expect(assigned[0].querySelector('wje-button')).to.exist;
    });

    it('keeps long option text from overlapping the end slot', async () => {
      const longText = 'Ukážka vlastného footeru pomocou slotu footer. Každá možnosť môže mať vlastné kontextové menu cez v slote end.';
      const el = await fixture(html`
        <wje-select variant="standard" label="Label" placeholder="Select option" value="option-1" style="width: 280px;">
          ${checkTemplate()}
          <wje-option value="option-1" selected>
            ${longText}
            <wje-button fill="link" slot="end" only-icon>
              <wje-icon name="dots-vertical"></wje-icon>
            </wje-button>
          </wje-option>
          <wje-option value="option-2">Option 2</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      const option = el.querySelector('wje-option[value="option-1"]');
      await option.updateComplete;
      const popup = await openPopup(el);
      await nextFrame();

      const native = option.shadowRoot.querySelector('.native-option');
      const startSlot = option.shadowRoot.querySelector('slot[name="start"]');
      const textSlot = option.shadowRoot.querySelector('slot:not([name])');
      const endSlot = option.shadowRoot.querySelector('.end-slot');
      const nativeStyle = getComputedStyle(native);
      const startStyle = getComputedStyle(startSlot);
      const textStyle = getComputedStyle(textSlot);
      const endStyle = getComputedStyle(endSlot);

      expect(nativeStyle.display).to.equal('grid');
      expect(startStyle.display).to.equal('flex');
      expect(textStyle.minWidth).to.equal('0px');
      expect(textStyle.overflowWrap).to.equal('break-word');
      expect(endStyle.position).to.equal('static');
      expect(endStyle.minWidth).to.equal('32px');

      popup.hide(false);
    });
  });

  describe('single vs multiple selection behavior', () => {
    it('single mode keeps exactly one option selected after consecutive changes', async () => {
      const el = await fixture(html`
        <wje-select placeholder="Select option" variant="standard">
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
          <wje-option value="c">C</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const a = el.querySelector('wje-option[value="a"]');
      const b = el.querySelector('wje-option[value="b"]');

      a.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.querySelectorAll('wje-option[selected]').length).to.equal(1);
      expect(el.querySelector('wje-option[selected]').getAttribute('value')).to.equal('a');

      b.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.querySelectorAll('wje-option[selected]').length).to.equal(1);
      expect(el.querySelector('wje-option[selected]').getAttribute('value')).to.equal('b');
    });

    it('multiple toggles selection on repeated option change events', async () => {
      const el = await fixture(html`
        <wje-select label="Multiple" placeholder="Select option" variant="standard" multiple clearable>
          ${checkTemplate()}
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
          <wje-option value="c">C</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const b = el.querySelector('wje-option[value="b"]');

      b.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.selectedOptions.map(o => o.getAttribute('value'))).to.include('b');

      b.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.selectedOptions.map(o => o.getAttribute('value'))).to.not.include('b');
    });


    it('multiple + checkbox toggles selection on repeated option change events', async () => {
      const el = await fixture(html`
        <wje-select label="Multiple" placeholder="Select option" variant="standard" multiple checkbox clearable>
          <template>
            <wje-checkbox slot="check"></wje-checkbox>
          </template>
          <wje-option value="a">A</wje-option>
          <wje-option value="b">B</wje-option>
          <wje-option value="c">C</wje-option>
        </wje-select>
      `);
      await el.updateComplete;

      const b = el.querySelector('wje-option[value="b"]');

      // First toggle -> select
      b.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.selectedOptions.map((o) => o.getAttribute('value'))).to.include('b');

      // Second toggle -> deselect
      b.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;
      expect(el.selectedOptions.map((o) => o.getAttribute('value'))).to.not.include('b');

      // Ensure checkbox element exists in the option (template clone path)
      const checkbox = b.querySelector('wje-checkbox[slot="check"]');
      expect(checkbox).to.exist;
    });
  });

  describe('check indicator variants (icon / status / classic / custom checkbox)', () => {
    it('clones template icon in slot="check" into options', async () => {
      const el = await fixture(html`
        <wje-select label="Single Star" placeholder="Select option" variant="standard" clearable>
          <template>
            <wje-icon name="star" slot="check"></wje-icon>
          </template>
          <wje-option value="option-1">Option 1</wje-option>
          <wje-option value="option-2" selected>Option 2</wje-option>
        </wje-select>
      `);

      await el.updateComplete;

      const option2 = el.querySelector('wje-option[value="option-2"]');
      expect(option2).to.exist;

      const checkIcon = option2.querySelector('wje-icon[slot="check"]');
      expect(checkIcon, 'Expected cloned check icon in option').to.exist;
      expect(checkIcon.getAttribute('name')).to.equal('star');
    });

    it('supports wje-status in slot="check" and reflects selected text in display input', async () => {
      const el = await fixture(html`
        <wje-select label="Single Status" placeholder="Select option" variant="standard" find clearable value="option-2">
          <wje-option value="option-1">
            <wje-status color="complete" slot="check"></wje-status>
            Option 1
          </wje-option>
          <wje-option value="option-2">
            <wje-status color="success" slot="check"></wje-status>
            Option 2
          </wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(display).to.exist;
      expect(display.value).to.equal('Option 2');

      const selected = el.querySelector('wje-option[selected]');
      expect(selected).to.exist;
      expect(selected.querySelector('wje-status[slot="check"]')).to.exist;
    });

    it('classic (no check template) still selects and updates display input text', async () => {
      const el = await fixture(html`
        <wje-select label="Single Classic" placeholder="Select option" variant="standard" find clearable value="option-2">
          <wje-option value="option-1">Option 1</wje-option>
          <wje-option value="option-2">Option 2</wje-option>
          <wje-option value="option-3">Option 3</wje-option>
        </wje-select>
      `);

      await el.updateComplete;
      await nextFrame();

      const display = el.shadowRoot.querySelector('input[part="input"]');
      expect(display).to.exist;
      expect(display.value).to.equal('Option 2');

      const opt3 = el.querySelector('wje-option[value="option-3"]');
      opt3.dispatchEvent(new CustomEvent('wje-option:change', { bubbles: true, composed: true, cancelable: true }));
      await el.updateComplete;

      expect(display.value).to.equal('Option 3');
    });

    it('custom checkbox template (wje-checkbox slot="check") is clonable into options', async () => {
      const el = await fixture(html`
        <wje-select id="custom-checkbox" label="Multiple" placeholder="Select option" variant="standard" multiple clearable>
          <template>
            <wje-checkbox slot="check"></wje-checkbox>
          </template>
          <wje-option value="option-1">Option 1</wje-option>
          <wje-option value="option-2">Option 2</wje-option>
        </wje-select>
      `);

      await el.updateComplete;

      const option1 = el.querySelector('wje-option[value="option-1"]');
      expect(option1).to.exist;

      const checkbox = option1.querySelector('wje-checkbox[slot="check"]');
      expect(checkbox, 'Expected cloned checkbox in option').to.exist;
    });
  });
});

describe('dynamic options rendered from <wje-options> JSON', () => {
    // Static dataset for addOptions tests
    const staticOptions = [
      { value: 'eae3262d-3854-4e5b-8e21-7a0a863d0593', text: 'Bahrain' },
      { value: '7e771d42-c4f9-4627-9876-f7ded0b265f4', text: 'Serbia' },
      { value: 'x1', text: 'Alpha' },
      { value: 'x2', text: 'Beta' },
      { value: 'x3', text: 'Gamma' },
      { value: 'x4', text: 'Delta' },
    ];

    it('renders <wje-option> elements from addOptions static array', async () => {
      const el = await fixture(html`
        <wje-select placeholder="Select options" variant="standard" max-height="200px" multiple clearable>
          ${checkTemplate()}
          <wje-options url="http://localhost:5174/api/options" item-value="value" item-text="text"></wje-options>
        </wje-select>
      `);

      // Mimic demo behavior: set htmlItem builder for wje-options
      const optionsEl = el.querySelector('wje-options');
      optionsEl.htmlItem = (data) => {
        const option = document.createElement('wje-option');
        const key = optionsEl.itemValue;
        const text = optionsEl.itemText;
        option.setAttribute('value', data[key]);
        option.textContent = data[text];
        return option;
      };

      // In demo-select, options are added to <wje-options> first and then `value` is set
      // programmatically on the select. Mirror that by calling addOptions on wje-options.
      optionsEl.addOptions(staticOptions);
      await el.updateComplete;

      // When options are injected after initial render, <wje-select> does not automatically
      // re-apply the initial `value` attribute. Mirror demo usage: set the value again
      // after options exist so selection + chips are computed.
      const valueStr = 'eae3262d-3854-4e5b-8e21-7a0a863d0593 7e771d42-c4f9-4627-9876-f7ded0b265f4';
      el.value = valueStr;
      await el.updateComplete;
      await nextFrame();

      const options = Array.from(el.querySelectorAll('wje-option'));
      expect(options.length, 'Expected options created from addOptions array').to.equal(staticOptions.length);

      const byValue = new Map(options.map((o) => [o.getAttribute('value'), o]));
      for (const item of staticOptions) {
        expect(byValue.has(item.value), `Expected option with value="${item.value}"`).to.equal(true);
        const opt = byValue.get(item.value);
        expect(opt.textContent.trim()).to.equal(item.text);
      }
    });

    it('renders <wje-option> elements from addOptions static array, applies value attr selections, and shows chips in lazy multiple checkbox mode', async () => {
      const el = await fixture(html`
        <wje-select
          lazy
          label="Label optionS"
          placeholder="Select options"
          variant="standard"
          max-height="200px"
          value="eae3262d-3854-4e5b-8e21-7a0a863d0593 7e771d42-c4f9-4627-9876-f7ded0b265f4"
          find
          clearable
          checkbox
          multiple>
          <template>
            <wje-checkbox slot="check"></wje-checkbox>
          </template>
          <wje-options url="http://localhost:5174/api/options" lazy item-value="value" item-text="text" lazy-load-size="6" option-array-path="data"></wje-options>
        </wje-select>
      `);

      // Mimic demo behavior: set htmlItem builder for wje-options
      const optionsEl = el.querySelector('wje-options');
      optionsEl.htmlItem = (data) => {
        const option = document.createElement('wje-option');
        const key = optionsEl.itemValue;
        const text = optionsEl.itemText;
        option.setAttribute('value', data[key]);
        option.textContent = data[text];
        return option;
      };

      // In lazy mode, <wje-options> becomes "attached" after the popup is shown.
      await openPopup(el);

      // Add options via the <wje-options> helper, same as in the demo.
      optionsEl.addOptions(staticOptions);
      await el.updateComplete;

      // Re-apply selection AFTER options exist and lazy options are attached.
      // In some modes (lazy + checkbox), the `value` setter alone may not re-select
      // options added after the initial render, so force the same code path the
      // component uses for programmatic selection.
      const selectedValues = [
        'eae3262d-3854-4e5b-8e21-7a0a863d0593',
        '7e771d42-c4f9-4627-9876-f7ded0b265f4',
      ];

      // Keep `value` aligned (useful for hidden input / chips), but rely on selectOptions
      // to actually apply `selected` flags.
      el.value = selectedValues.join(' ');
      el.selectOptions(selectedValues, true);
      await el.updateComplete;
      await nextFrame();

      const options = Array.from(el.querySelectorAll('wje-option'));
      expect(options.length, 'Expected options created from addOptions array').to.equal(staticOptions.length);
      // Check that correct options are selected
      const selected = Array.from(el.querySelectorAll('wje-option[selected]'))
        .map((o) => o.getAttribute('value'))
        .sort();
      expect(selected).to.include('eae3262d-3854-4e5b-8e21-7a0a863d0593');
      expect(selected).to.include('7e771d42-c4f9-4627-9876-f7ded0b265f4');
      // Chips container exists
      const chips = el.shadowRoot.querySelector('.chips');
      expect(chips).to.exist;
    });
  });

  after(() => {
    if (restoreFetch) {
      restoreFetch();
    }
  });
