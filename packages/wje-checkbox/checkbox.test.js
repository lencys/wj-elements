import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-checkbox.js';

describe('<wje-checkbox>', () => {
  it('restores checked and unchecked states and payloads on form reset', async () => {
    const form = await fixture(html`
      <form>
        <wje-checkbox name="yes" checked value="confirmed"></wje-checkbox>
        <wje-checkbox name="no" required></wje-checkbox>
      </form>
    `);
    const [yes, no] = form.children;
    await Promise.all([yes.updateComplete, no.updateComplete]);
    yes.checked = false;
    no.checked = true;
    form.reset();
    expect(yes.input.checked).to.be.true;
    expect(no.input.checked).to.be.false;
    expect(no.validity.valueMissing).to.be.true;
    expect(no.invalid).to.be.false;
    expect(no.checkValidity()).to.be.false;
    expect(no.invalid).to.be.true;
    form.reset();
    expect(no.invalid).to.be.false;
    expect(no.validity.valueMissing).to.be.true;
    expect(new FormData(form).get('yes')).to.equal('confirmed');
    expect(new FormData(form).get('no')).to.equal('off');
  });

  it('sets role checkbox and aria-checked false by default', async () => {
    const el = await fixture(html`<wje-checkbox>Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('checkbox');
    expect(el.getAttribute('aria-checked')).to.equal('false');
  });

  it('sets aria-checked true when checked', async () => {
    const el = await fixture(html`<wje-checkbox checked>Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-checked')).to.equal('true');
  });

  it('sets aria-checked mixed when indeterminate', async () => {
    const el = await fixture(html`<wje-checkbox indeterminate>Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-checked')).to.equal('mixed');
  });

  it('sets aria-disabled when disabled', async () => {
    const el = await fixture(html`<wje-checkbox disabled>Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-disabled')).to.equal('true');
  });

  it('sets aria-invalid when required and unchecked, clears after checking', async () => {
    const el = await fixture(html`<wje-checkbox required>Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('true');

    el.checked = true;
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('false');
  });

  it('sets aria-label from label attribute', async () => {
    const el = await fixture(html`<wje-checkbox label="Agree">Label</wje-checkbox>`);
    await el.updateComplete;
    expect(el.getAttribute('aria-label')).to.equal('Agree');
  });
});
