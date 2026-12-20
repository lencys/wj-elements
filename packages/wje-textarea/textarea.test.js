import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-textarea.js';

describe('<wje-textarea>', () => {
  it('restores text, empty fields, counters and validation on form reset', async () => {
    const form = await fixture(html`
      <form>
        <wje-textarea name="note" counter value="Initial"></wje-textarea>
        <wje-textarea name="message">Hello</wje-textarea>
        <wje-textarea name="blank" required></wje-textarea>
      </form>
    `);
    const [note, message, blank] = form.children;
    for (const field of form.children) {
      await field.updateComplete;
      field.input.value = 'Draft';
      field.input.dispatchEvent(new Event('input'));
    }
    form.reset();
    expect(note.input.value).to.equal('Initial');
    expect(note.counterElement.innerText).to.equal('7/1000');
    expect(message.input.value).to.equal('Hello');
    expect(blank.input.value).to.equal('');
    expect(blank.validity.valueMissing).to.be.true;
    expect(blank.invalid).to.be.false;
    expect(blank.checkValidity()).to.be.false;
    expect(blank.invalid).to.be.true;
    form.reset();
    expect(blank.invalid).to.be.false;
    expect(blank.validity.valueMissing).to.be.true;
    expect(Object.fromEntries(new FormData(form))).to.deep.equal({ note: 'Initial', message: 'Hello', blank: '' });
  });

  it('can move the required marker to the label', async () => {
    const field = await fixture(html`<wje-textarea label="Note" required></wje-textarea>`);
    await field.updateComplete;
    expect(getComputedStyle(field.labelElement, '::after').content).to.equal('none');
    field.style.setProperty('--wje-input-required-label-symbol', '"*"');
    field.style.setProperty('--wje-input-required-symbol', 'none');
    expect(getComputedStyle(field.labelElement, '::after').content).to.equal('"*"');
    expect(getComputedStyle(field.context.querySelector('.wrapper'), '::after').content).to.equal('none');
  });

  it('sets role textbox and aria-required when required', async () => {
    const el = await fixture(html`<wje-textarea required></wje-textarea>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('textbox');
    expect(el.getAttribute('aria-required')).to.equal('true');
  });

  it('sets aria-invalid when required and empty, clears when value set', async () => {
    const el = await fixture(html`<wje-textarea required></wje-textarea>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('true');

    el.value = 'hello';
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('false');
  });

  it('sets aria-disabled when disabled', async () => {
    const el = await fixture(html`<wje-textarea disabled></wje-textarea>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-disabled')).to.equal('true');
  });

  it('sets aria-readonly when readonly', async () => {
    const el = await fixture(html`<wje-textarea readonly></wje-textarea>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-readonly')).to.equal('true');
  });

  it('sets aria-label from label attribute', async () => {
    const el = await fixture(html`<wje-textarea label="Notes"></wje-textarea>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).to.equal('Notes');
  });

  it('sets aria-describedby to the error slot id', async () => {
    const el = await fixture(html`<wje-textarea></wje-textarea>`);
    await el.updateComplete;
    const describedBy = el.getAttribute('aria-describedby');
    expect(describedBy).to.match(/^wje-textarea-\d+-error$/);
  });

  it('keeps label element only when label is provided', async () => {
    const noLabel = await fixture(html`<wje-textarea></wje-textarea>`);
    await noLabel.updateComplete;
    const noLabelEl = noLabel.context.querySelector('[part=\"label\"]');
    expect(noLabelEl).to.equal(null);

    const withLabel = await fixture(html`<wje-textarea label="Message"></wje-textarea>`);
    await withLabel.updateComplete;
    const labelEl = withLabel.context.querySelector('[part=\"label\"]');
    expect(labelEl).to.not.equal(null);
    expect(labelEl.textContent).to.equal('Message');
  });

  it('syncs placeholder on attribute change', async () => {
    const el = await fixture(html`<wje-textarea></wje-textarea>`);
    await el.updateComplete;
    el.setAttribute('placeholder', 'Type here');
    await el.updateComplete;
    expect(el.input.placeholder).to.equal('Type here');
  });

  it('syncs name on attribute change', async () => {
    const el = await fixture(html`<wje-textarea></wje-textarea>`);
    await el.updateComplete;
    el.setAttribute('name', 'bio');
    await el.updateComplete;
    expect(el.input.name).to.equal('bio');
  });

  it('reflects value attribute to native textarea after render', async () => {
    const el = await fixture(html`<wje-textarea value="Initial"></wje-textarea>`);
    await el.updateComplete;
    expect(el.input.value).to.equal('Initial');
  });

  it('preserves line breaks and blank lines from the initial value attribute', async () => {
    const value = 'First line\nSecond line\n\nLast paragraph\n';
    const el = await fixture(html`<wje-textarea value=${value}></wje-textarea>`);
    await el.updateComplete;

    expect(el.value).to.equal(value);
    expect(el.input.value).to.equal(value);
  });

  it('preserves multiline property values after rendering and reopening', async () => {
    const value = 'First line\n\nSecond paragraph\nLiteral <br> & text';
    const el = await fixture(html`<wje-textarea .value=${value}></wje-textarea>`);
    await el.updateComplete;
    expect(el.value).to.equal(value);

    const edited = `${el.value}\nAnother line`;
    el.input.value = edited;
    el.input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    const saved = JSON.parse(JSON.stringify({ description: el.value }));
    expect(saved.description).to.equal(edited);

    const reopened = await fixture(html`<wje-textarea .value=${saved.description}></wje-textarea>`);
    await reopened.updateComplete;
    expect(reopened.value).to.equal(edited);
    expect(reopened.input.value).to.equal(edited);
  });

  it('syncs rows on attribute change', async () => {
    const el = await fixture(html`<wje-textarea></wje-textarea>`);
    await el.updateComplete;
    el.setAttribute('rows', '5');
    await el.updateComplete;
    expect(el.input.getAttribute('rows')).to.equal('5');
  });
});
