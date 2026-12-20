import '../../dist/wje-element.js';
import { aTimeout, expect, fixture, html, oneEvent } from '@open-wc/testing';
import '../../dist/wje-button.js';
import '../../dist/wje-icon.js';
import '../../dist/wje-input.js';

describe('<wje-input>', () => {
  it('themes the standard field independently of its label', async () => {
    const el = await fixture(html`
      <wje-input variant="standard" label="Street" required style="
        --wje-input-value-font-family: monospace;
        --wje-input-value-font-size: 19px;
        --wje-input-padding-inline: 15px;
        --wje-input-line-height: 44px;
        --wje-input-border-width: 2px;
        --wje-input-border-style: solid;
        --wje-input-focus-outline: 3px solid orange;
        --wje-input-focus-outline-offset: 2px;
        --wje-input-required-symbol: none;
        --wje-input-required-label-symbol: ' *';
      "></wje-input>
    `);
    await el.updateComplete;
    const style = getComputedStyle(el.input);
    expect(style.fontFamily).to.equal('monospace');
    expect(style.fontSize).to.equal('19px');
    expect(style.paddingInlineStart).to.equal('15px');
    expect(el.input.offsetHeight).to.equal(48);
    expect(getComputedStyle(el.labelElement, '::after').content).to.equal('" *"');
    expect(getComputedStyle(el.context.querySelector('.wrapper'), '::after').content).to.equal('none');
    el.input.focus();
    expect(style.outlineWidth).to.equal('3px');
    expect(style.outlineOffset).to.equal('2px');
    el.input.blur();
    expect(style.outlineStyle).to.equal('none');
  });

  it('resets the field value and hides validation feedback without dropping required', async () => {
    const form = await fixture(html`
      <form>
        <wje-input name="street" label="Street" required></wje-input>
        <wje-input name="city" value="Lipa"></wje-input>
      </form>
    `);
    const [street, city] = form.querySelectorAll('wje-input');
    await Promise.all([street.updateComplete, city.updateComplete]);
    city.value = 'Brod';
    expect(street.checkValidity()).to.be.false;
    expect(street.invalid).to.be.true;
    form.reset();
    expect(street.invalid).to.be.false;
    expect(new FormData(form).get('street')).to.equal('');
    expect(new FormData(form).get('city')).to.equal('Lipa');
    expect(city.input.value).to.equal('Lipa');
    expect(street.checkValidity()).to.be.false;
    street.input.value = 'Lipová';
    street.input.dispatchEvent(new Event('input'));
    expect(street.labelElement.classList.contains('fade')).to.be.true;
    form.reset();
    expect(street.labelElement.classList.contains('fade')).to.be.false;
  });

  it('sets role textbox and aria-required when required', async () => {
    const el = await fixture(html`<wje-input required></wje-input>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('textbox');
    expect(el.getAttribute('aria-required')).to.equal('true');
  });

  it('sets aria-invalid when required and empty, clears when value set', async () => {
    const el = await fixture(html`<wje-input required></wje-input>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('true');

    el.value = 'hello';
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('false');
  });

  it('sets aria-disabled when disabled', async () => {
    const el = await fixture(html`<wje-input disabled></wje-input>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-disabled')).to.equal('true');
  });

  it('sets aria-readonly when readonly', async () => {
    const el = await fixture(html`<wje-input readonly></wje-input>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-readonly')).to.equal('true');
  });

  it('sets aria-label from label attribute', async () => {
    const el = await fixture(html`<wje-input label="Email"></wje-input>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).to.equal('Email');
  });

  it('sets aria-describedby to the error slot id', async () => {
    const el = await fixture(html`<wje-input></wje-input>`);
    await el.updateComplete;
    const describedBy = el.getAttribute('aria-describedby');
    expect(describedBy).to.match(/^wje-input-\d+-error$/);
  });

  it('keeps label element only when label is provided', async () => {
    const noLabel = await fixture(html`<wje-input></wje-input>`);
    await noLabel.updateComplete;
    const noLabelEl = noLabel.context.querySelector('[part=\"label\"]');
    expect(noLabelEl).to.equal(null);

    const withLabel = await fixture(html`<wje-input label="Name"></wje-input>`);
    await withLabel.updateComplete;
    const labelEl = withLabel.context.querySelector('[part=\"label\"]');
    expect(labelEl).to.not.equal(null);
    expect(labelEl.textContent).to.equal('Name');
  });

  it('adds fade class to label when value is prefilled', async () => {
    const el = await fixture(html`<wje-input label="Name" value="John"></wje-input>`);
    await el.updateComplete;
    const labelEl = el.context.querySelector('[part=\"label\"]');
    expect(labelEl.classList.contains('fade')).to.equal(true);
  });

  it('syncs placeholder on attribute change', async () => {
    const el = await fixture(html`<wje-input></wje-input>`);
    await el.updateComplete;
    el.setAttribute('placeholder', 'Type here');
    await el.updateComplete;
    expect(el.input.placeholder).to.equal('Type here');
  });

  it('syncs type on attribute change', async () => {
    const el = await fixture(html`<wje-input></wje-input>`);
    await el.updateComplete;
    el.setAttribute('type', 'password');
    await el.updateComplete;
    expect(el.input.type).to.equal('password');
  });

  it('syncs number step on initial render and attribute change', async () => {
    const el = await fixture(html`<wje-input type="number" step="0.01"></wje-input>`);
    await el.updateComplete;
    expect(el.input.type).to.equal('number');
    expect(el.input.getAttribute('step')).to.equal('0.01');

    el.setAttribute('step', 'any');
    expect(el.input.getAttribute('step')).to.equal('any');
  });

  it('syncs name on attribute change', async () => {
    const el = await fixture(html`<wje-input></wje-input>`);
    await el.updateComplete;
    el.setAttribute('name', 'username');
    await el.updateComplete;
    expect(el.input.name).to.equal('username');
  });

  it('syncs disabled on attribute change', async () => {
    const el = await fixture(html`<wje-input></wje-input>`);
    await el.updateComplete;
    el.setAttribute('disabled', '');
    await el.updateComplete;
    expect(el.input.disabled).to.equal(true);
    expect(el.getAttribute('aria-disabled')).to.equal('true');
  });

  it('reflects value attribute to native input after render', async () => {
    const el = await fixture(html`<wje-input value="Initial"></wje-input>`);
    await el.updateComplete;
    expect(el.input.value).to.equal('Initial');
  });

  it('clears value and dispatches clear event when clear button is clicked', async () => {
    const el = await fixture(html`<wje-input clearable value="Hello"></wje-input>`);
    await el.updateComplete;
    const clearBtn = el.context.querySelector('wje-button.clear');
    expect(clearBtn).to.not.equal(null);
    const evPromise = oneEvent(clearBtn, 'wje-input:clear');
    clearBtn.dispatchEvent(new CustomEvent('wje-button:click', { bubbles: true, composed: true }));
    await evPromise;
    expect(el.input.value).to.equal('');
    expect(el.value).to.equal('');
  });

  it('offsets the clear button from native number controls', async () => {
    const el = await fixture(html`<wje-input variant="standard" type="number" clearable value="12.50"></wje-input>`);
    await el.updateComplete;

    const clearBtn = el.context.querySelector('wje-button.clear');
    const clearRight = parseFloat(getComputedStyle(clearBtn).right);
    const inputPaddingRight = parseFloat(getComputedStyle(el.input).paddingRight);
    const expectedClearSpace = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2;

    expect(clearRight).to.be.greaterThan(0);
    expect(inputPaddingRight).to.be.greaterThan(clearRight + expectedClearSpace);
  });

  it('reserves clear button space for long text values', async () => {
    const el = await fixture(html`
      <wje-input
        variant="standard"
        clearable
        value="ishkdhkjhaskjhddkhsajhdkjhsakhdjkhsahjdkh dsjahbjhd asdk"
      ></wje-input>
    `);
    await el.updateComplete;

    const clearBtn = el.context.querySelector('wje-button.clear');
    const clearRight = parseFloat(getComputedStyle(clearBtn).right);
    const inputPaddingRight = parseFloat(getComputedStyle(el.input).paddingRight);
    const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const expectedClearWidth = rootFontSize * 1.625;
    const expectedClearGap = rootFontSize * 0.5;

    expect(inputPaddingRight).to.be.closeTo(clearRight + expectedClearWidth + expectedClearGap, 1);
  });

  it('keeps focus when invalid state clears after the user starts typing', async () => {
    const el = await fixture(html`<wje-input required label="Name"></wje-input>`);
    await el.updateComplete;

    el.invalid = true;
    el.errorMessage.textContent = 'This field is required';

    const initialInput = el.input;
    initialInput.focus();

    initialInput.value = 'A';
    initialInput.dispatchEvent(new Event('input', { bubbles: true, composed: true }));

    await aTimeout(0);

    expect(el.input).to.equal(initialInput);
    expect(el.hasAttribute('invalid')).to.equal(false);
    expect(el.shadowRoot.activeElement).to.equal(el.input);
  });

  it('does not rewrite the native input value while handling number input', async () => {
    const el = await fixture(html`<wje-input type="number" step="0.01"></wje-input>`);
    await el.updateComplete;

    const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    let writes = 0;

    Object.defineProperty(el.input, 'value', {
      configurable: true,
      get() {
        return descriptor.get.call(this);
      },
      set(value) {
        writes += 1;
        descriptor.set.call(this, value);
      },
    });

    try {
      el.input.value = '1.25';
      writes = 0;

      el.input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));

      expect(writes).to.equal(0);
      expect(el.value).to.equal('1.25');
      expect(el.input.value).to.equal('1.25');
    } finally {
      delete el.input.value;
    }
  });
});
