import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-element.js';
import '../../dist/wje-file-upload-item.js';

describe('<wje-file-upload-item>', () => {
    it('displays names and translated progress labels literally and keeps the remove icon', async () => {
        const el = document.createElement('wje-file-upload-item');
        const name = '<b>report</b> & "draft".pdf';
        el.setAttribute('name', name);
        el.size = 50;
        el.setAttribute('uploaded', '25');
        el.localizer.translate = key => key === 'wj.file.upload.uploaded' ? '<i>Uploaded</i>' : '<b>of</b>';
        await fixture(html`${el}`);
        await el.updateComplete;

        const root = el.shadowRoot;
        expect(root.querySelector('.name').textContent).to.equal(name);
        expect(root.querySelector('i, b')).to.be.null;
        expect(root.querySelector('wje-button').getAttribute('label')).to.equal(`Remove ${name}`);
        expect(root.querySelector('wje-button wje-icon[name="x"][size="small"]')).to.exist;
        const labels = root.querySelectorAll('wje-format-digital span[slot="start"]');
        expect(labels[0].textContent).to.equal('<i>Uploaded</i>');
        expect(labels[1].textContent).to.equal('\u00a0<b>of</b> ');
    });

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
