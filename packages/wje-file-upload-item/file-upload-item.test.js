import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-element.js';
import '../../dist/wje-file-upload-item.js';

describe('<wje-file-upload-item>', () => {
    it('preserves a custom aria-label on the remove button', async () => {
        const el = await fixture(html`<wje-file-upload-item name="report.pdf"></wje-file-upload-item>`);
        await el.updateComplete;

        const button = el.shadowRoot.querySelector('wje-button');
        button.removeAttribute('label');
        button.setAttribute('aria-label', 'Delete report');

        el.syncAria();

        expect(button.getAttribute('aria-label')).to.equal('Delete report');
        expect(button.hasAttribute('label')).to.equal(false);
    });

    it('generates a remove button label from the file name', async () => {
        const el = await fixture(html`<wje-file-upload-item name="report.pdf"></wje-file-upload-item>`);
        await el.updateComplete;

        const button = el.shadowRoot.querySelector('wje-button');

        expect(button.getAttribute('label')).to.equal('Remove report.pdf');
    });

    it('generates a default remove button label without a file name', async () => {
        const el = await fixture(html`<wje-file-upload-item name="report.pdf"></wje-file-upload-item>`);
        await el.updateComplete;

        const button = el.shadowRoot.querySelector('wje-button');
        button.removeAttribute('label');
        el.removeAttribute('name');
        el.nameEl.textContent = '';

        el.syncAria();

        expect(button.getAttribute('label')).to.equal('Remove file');
    });
});
