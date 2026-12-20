import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-orgchart.js';

describe('Orgchart', () => {
    it('supports the flat attribute through a property', async () => {
        const el = await fixture(html`<wje-orgchart></wje-orgchart>`);

        el.flat = true;
        expect(el.hasAttribute('flat')).to.equal(true);
        expect(el.flat).to.equal(true);

        el.flat = false;
        expect(el.hasAttribute('flat')).to.equal(false);
        expect(el.flat).to.equal(false);
    });
});
