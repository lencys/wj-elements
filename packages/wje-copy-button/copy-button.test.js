import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-copy-button.js';

const getElementByLocalName = (root, localName) => [...root.children].find((element) => element.localName === localName);

describe('<wje-copy-button>', () => {
    it('does not render a tooltip by default', async () => {
        const el = await fixture(html`<wje-copy-button value="Copy value"></wje-copy-button>`);
        await el.updateComplete;

        expect(getElementByLocalName(el.shadowRoot, 'wje-tooltip')).not.to.exist;
        expect(el.shadowRoot.querySelector('wje-icon')).to.exist;
    });

    it('does not render a tooltip when only label is present', async () => {
        const el = await fixture(html`
            <wje-copy-button value="Copy value" label="Kopírovať"></wje-copy-button>
        `);
        await el.updateComplete;

        expect(getElementByLocalName(el.shadowRoot, 'wje-tooltip')).not.to.exist;
        expect(el.getAttribute('aria-label')).to.equal('Kopírovať');
    });

    it('renders a tooltip when tooltip attribute is present', async () => {
        const el = await fixture(html`
            <wje-copy-button value="Copy value" tooltip="Copy text"></wje-copy-button>
        `);
        await el.updateComplete;

        const tooltip = getElementByLocalName(el.shadowRoot, 'wje-tooltip');

        expect(tooltip).to.exist;
        expect(tooltip.getAttribute('content')).to.equal('Copy text');
        expect(tooltip.querySelector('wje-icon')).to.exist;
    });

    it('uses label as tooltip fallback when tooltip attribute has no value', async () => {
        const el = await fixture(html`
            <wje-copy-button value="Copy value" tooltip label="Kopírovať"></wje-copy-button>
        `);
        await el.updateComplete;

        expect(getElementByLocalName(el.shadowRoot, 'wje-tooltip').getAttribute('content')).to.equal('Kopírovať');
    });

    it('updates tooltip content after copy only when tooltip exists', async () => {
        const el = await fixture(html`
            <wje-copy-button value="Copy value" tooltip="Copy text" label-success="Copied"></wje-copy-button>
        `);
        await el.updateComplete;

        const tooltip = getElementByLocalName(el.shadowRoot, 'wje-tooltip');

        el.copied();

        expect(tooltip.getAttribute('content')).to.equal('Copied');
    });

    it('does not fail copied state handling when tooltip is not rendered', async () => {
        const el = await fixture(html`<wje-copy-button value="Copy value"></wje-copy-button>`);
        await el.updateComplete;

        expect(() => el.copied()).not.to.throw();
    });
});
