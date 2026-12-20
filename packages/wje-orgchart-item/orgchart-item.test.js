import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-orgchart.js';
import '../../dist/wje-orgchart-group.js';
import '../../dist/wje-orgchart-item.js';

describe('OrgchartItem', () => {
    it('dispatches a public click event when the item card is clicked', async () => {
        const el = await fixture(html`<wje-orgchart-item id="user-1"><div class="profile">User</div></wje-orgchart-item>`);
        await el.updateComplete;

        let receivedEvent = null;
        el.addEventListener('wje-orgchart-item:click', (e) => {
            receivedEvent = e;
        });

        el.shadowRoot.querySelector('[part="card"]').click();

        expect(receivedEvent).to.exist;
        expect(receivedEvent.detail.target).to.equal(el);
        expect(receivedEvent.detail.originalEvent).to.be.instanceOf(MouseEvent);
    });

    it('does not dispatch the public click event when the expander is clicked', async () => {
        const el = await fixture(html`
      <wje-orgchart-item id="manager">
        Manager
        <wje-orgchart slot="child">
          <wje-orgchart-item>Child</wje-orgchart-item>
        </wje-orgchart>
      </wje-orgchart-item>
    `);
        await Promise.all([el, ...Array.from(el.querySelectorAll('wje-orgchart, wje-orgchart-item'))].map((node) => node.updateComplete));

        let clickCount = 0;
        el.addEventListener('wje-orgchart-item:click', () => {
            clickCount += 1;
        });

        const expander = el.shadowRoot.querySelector('[part="expander"]');
        expander.click();

        expect(clickCount).to.equal(0);
        expect(el.classList.contains('collapse')).to.equal(true);
        expect(expander.textContent).to.equal('+');
    });

    it('supports the virtual attribute through a property', async () => {
        const el = await fixture(html`<wje-orgchart-item></wje-orgchart-item>`);

        el.virtual = true;
        expect(el.hasAttribute('virtual')).to.equal(true);
        expect(el.virtual).to.equal(true);

        el.virtual = false;
        expect(el.hasAttribute('virtual')).to.equal(false);
        expect(el.virtual).to.equal(false);
    });

    it('renders a virtual item without its own card or expander', async () => {
        const el = await fixture(html`
      <wje-orgchart style="--wje-border-color: #000; --wje-orgchart-group-height-line: 20px; --wje-orgchart-item-height-line: 20px;">
        <wje-orgchart-group id="visible" title="Visible">
          <wje-orgchart-item>A1</wje-orgchart-item>
        </wje-orgchart-group>
        <wje-orgchart-item id="virtual" virtual>
          <wje-orgchart slot="child" flat>
            <wje-orgchart-group id="hidden" title="Hidden">
              <wje-orgchart-item>B1</wje-orgchart-item>
            </wje-orgchart-group>
            <wje-orgchart-group id="sibling" title="Sibling">
              <wje-orgchart-item>C1</wje-orgchart-item>
            </wje-orgchart-group>
          </wje-orgchart>
        </wje-orgchart-item>
      </wje-orgchart>
    `);
        await Promise.all(Array.from(el.querySelectorAll('wje-orgchart-item, wje-orgchart-group')).map((node) => node.updateComplete));

        const virtual = el.querySelector('#virtual');
        const visible = el.querySelector('#visible');
        const hidden = el.querySelector('#hidden');
        const sibling = el.querySelector('#sibling');

        expect(virtual.shadowRoot.querySelector('wje-card')).not.to.exist;
        expect(virtual.shadowRoot.querySelector('[part="expander"]')).not.to.exist;
        expect(virtual.shadowRoot.querySelector('slot[name="child"]')).to.exist;
        expect(Math.round(visible.getBoundingClientRect().top)).to.equal(Math.round(hidden.getBoundingClientRect().top));
        expect(Math.round(hidden.getBoundingClientRect().top)).to.equal(Math.round(sibling.getBoundingClientRect().top));
    });

    it('draws only horizontal connector pseudo-elements for virtual items', async () => {
        const el = await fixture(html`
      <wje-orgchart style="--wje-border-color: #000; --wje-orgchart-group-height-line: 20px; --wje-orgchart-item-height-line: 20px;">
        <wje-orgchart-group title="Visible">
          <wje-orgchart-item>A1</wje-orgchart-item>
        </wje-orgchart-group>
        <wje-orgchart-item id="virtual" virtual>
          <wje-orgchart slot="child" flat>
            <wje-orgchart-group title="Hidden">
              <wje-orgchart-item>B1</wje-orgchart-item>
            </wje-orgchart-group>
            <wje-orgchart-group title="Sibling">
              <wje-orgchart-item>C1</wje-orgchart-item>
            </wje-orgchart-group>
          </wje-orgchart>
        </wje-orgchart-item>
        <wje-orgchart-group title="After">
          <wje-orgchart-item>D1</wje-orgchart-item>
        </wje-orgchart-group>
      </wje-orgchart>
    `);
        await Promise.all(Array.from(el.querySelectorAll('wje-orgchart-item, wje-orgchart-group')).map((node) => node.updateComplete));

        const virtual = el.querySelector('#virtual');
        const before = getComputedStyle(virtual, '::before');
        const after = getComputedStyle(virtual, '::after');

        expect(before.borderTopWidth).to.equal('1px');
        expect(before.borderRightStyle).to.equal('none');
        expect(before.borderTopRightRadius).to.equal('0px');
        expect(after.borderTopWidth).to.equal('1px');
        expect(after.borderLeftStyle).to.equal('none');
        expect(after.borderTopLeftRadius).to.equal('0px');
    });

    it('keeps the incoming connector for a single child in a flat chart', async () => {
        const el = await fixture(html`
      <wje-orgchart style="--wje-border-color: #000; --wje-orgchart-group-height-line: 20px; --wje-orgchart-item-height-line: 20px;">
        <wje-orgchart-item>
          Parent
          <wje-orgchart slot="child">
            <wje-orgchart-item virtual>
              <wje-orgchart slot="child" flat>
                <wje-orgchart-group id="single" title="Presales">
                  <wje-orgchart-item>F1</wje-orgchart-item>
                </wje-orgchart-group>
              </wje-orgchart>
            </wje-orgchart-item>
          </wje-orgchart>
        </wje-orgchart-item>
      </wje-orgchart>
    `);
        await Promise.all(Array.from(el.querySelectorAll('wje-orgchart, wje-orgchart-item, wje-orgchart-group')).map((node) => node.updateComplete));
        await new Promise((resolve) => requestAnimationFrame(resolve));

        const group = el.querySelector('#single');
        const style = getComputedStyle(group);
        const after = getComputedStyle(group, '::after');

        expect(group.classList.contains('flat-child')).to.equal(true);
        expect(parseFloat(style.paddingTop)).to.be.greaterThan(0);
        expect(after.display).not.to.equal('none');
        expect(after.borderLeftWidth).to.equal('1px');
        expect(after.borderTopStyle).to.equal('none');
    });

    it('draws square connector corners for edge items and groups', async () => {
        const el = await fixture(html`
      <wje-orgchart style="--wje-border-color: #000;">
        <wje-orgchart-group id="first-group" title="First">
          <wje-orgchart-item>A1</wje-orgchart-item>
        </wje-orgchart-group>
        <wje-orgchart-item id="last-item">B1</wje-orgchart-item>
      </wje-orgchart>
    `);
        await Promise.all(Array.from(el.querySelectorAll('wje-orgchart-item, wje-orgchart-group')).map((node) => node.updateComplete));

        const firstGroupAfter = getComputedStyle(el.querySelector('#first-group'), '::after');
        const lastItemBefore = getComputedStyle(el.querySelector('#last-item'), '::before');

        expect(firstGroupAfter.borderTopLeftRadius).to.equal('0px');
        expect(lastItemBefore.borderTopRightRadius).to.equal('0px');
    });
});
