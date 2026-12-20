import '../../dist/wje-element.js';
import { expect, fixture, html, oneEvent } from '@open-wc/testing';
import '../../dist/wje-radio.js';
import '../../dist/wje-radio-group.js';

describe('<wje-radio-group>', () => {
  it('styles only the group label', async () => {
    const group = await fixture(html`
      <wje-radio-group label="Reply by" required style="--wje-input-required-label-symbol: ' *'; --wje-radio-group-label-font-size: 20px; --wje-radio-group-label-font-weight: 700; --wje-radio-group-label-line-height: 28px;">
        <wje-radio value="a">Email</wje-radio>
      </wje-radio-group>
    `);
    await group.updateComplete;
    const label = getComputedStyle(group.context.querySelector('label'));
    expect(getComputedStyle(group.context.querySelector('label'), '::after').content).to.equal('" *"');
    expect(label.fontSize).to.equal('20px');
    expect(label.fontWeight).to.equal('700');
    expect(label.lineHeight).to.equal('28px');
    expect(getComputedStyle(group.firstElementChild).fontSize).to.equal(getComputedStyle(group).fontSize);
  });

  it('silently resets selected and empty groups, including the native controls and FormData', async () => {
    const form = await fixture(html`
      <form>
        <wje-radio-group name="reply" value="a">
          <wje-radio value="a">Email</wje-radio>
          <wje-radio value="b">Post</wje-radio>
        </wje-radio-group>
        <wje-radio-group name="extra" required>
          <wje-radio value="c">Other</wje-radio>
        </wje-radio-group>
      </form>
    `);
    const [reply, extra] = form.children;
    await Promise.all([reply.updateComplete, extra.updateComplete]);
    reply.checkRadio(reply.children[1]);
    extra.checkRadio(extra.children[0]);
    let changes = 0;
    form.addEventListener('wje-radio-group:change', () => changes++);
    form.reset();

    expect(changes).to.equal(0);
    expect(reply.value).to.equal('a');
    expect(reply.children[0].input.checked).to.be.true;
    expect(reply.children[1].input.checked).to.be.false;
    expect(extra.children[0].input.checked).to.be.false;
    expect(extra.input.value).to.equal('');
    expect(extra.validity.valueMissing).to.be.true;
    expect(extra.invalid).to.be.false;
    expect(extra.checkValidity()).to.be.false;
    expect(extra.invalid).to.be.true;
    form.reset();
    expect(extra.invalid).to.be.false;
    expect(extra.validity.valueMissing).to.be.true;
    expect([...new FormData(form)]).to.deep.equal([['reply', 'a']]);
  });

  it('sets role radiogroup and required aria', async () => {
    const el = await fixture(html`
      <wje-radio-group required>
        <wje-radio value="a">A</wje-radio>
        <wje-radio value="b">B</wje-radio>
      </wje-radio-group>
    `);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('radiogroup');
    expect(el.getAttribute('aria-required')).to.equal('true');
  });

  it('sets aria-disabled when disabled and aria-label from label', async () => {
    const el = await fixture(html`
      <wje-radio-group disabled label="Preferences">
        <wje-radio value="a">A</wje-radio>
        <wje-radio value="b">B</wje-radio>
      </wje-radio-group>
    `);
    await el.updateComplete;
    expect(el.getAttribute('aria-disabled')).to.equal('true');
    expect(el.getAttribute('aria-label')).to.equal('Preferences');
  });

  it('checks radio by value and updates group value', async () => {
    const el = await fixture(html`
      <wje-radio-group>
        <wje-radio value="a">A</wje-radio>
        <wje-radio value="b">B</wje-radio>
      </wje-radio-group>
    `);
    const radioB = el.querySelector('wje-radio[value="b"]');
    await radioB.updateComplete;

    el.checkRadio(radioB);
    expect(el.value).to.equal('b');
    expect(radioB.checked).to.equal(true);
  });

  it('updates selection on wje-radio:change', async () => {
    const el = await fixture(html`
      <wje-radio-group>
        <wje-radio value="a">A</wje-radio>
        <wje-radio value="b">B</wje-radio>
      </wje-radio-group>
    `);
    const radioA = el.querySelector('wje-radio[value="a"]');
    await radioA.updateComplete;

    const evPromise = oneEvent(el, 'wje-radio-group:change');
    radioA.dispatchEvent(new CustomEvent('wje-radio:change', { bubbles: true, composed: true }));
    await evPromise;
    expect(el.value).to.equal('a');
  });

  it('updates aria-invalid when invalid changes', async () => {
    const el = await fixture(html`
      <wje-radio-group>
        <wje-radio value="a">A</wje-radio>
      </wje-radio-group>
    `);
    await el.updateComplete;
    el.setAttribute('invalid', '');
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('true');
  });

  it('sets aria-invalid when required and empty, clears after selection', async () => {
    const el = await fixture(html`
      <wje-radio-group required>
        <wje-radio value="a">A</wje-radio>
        <wje-radio value="b">B</wje-radio>
      </wje-radio-group>
    `);
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('true');

    const radioB = el.querySelector('wje-radio[value="b"]');
    el.checkRadio(radioB);
    await el.updateComplete;
    expect(el.getAttribute('aria-invalid')).to.equal('false');
  });
});
