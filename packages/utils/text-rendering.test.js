import { expect, fixture, html, oneEvent, waitUntil } from '@open-wc/testing';
import '../../dist/wje-breadcrumb.js';
import '../../dist/wje-breadcrumbs.js';
import '../../dist/wje-carousel.js';
import '../../dist/wje-carousel-item.js';
import '../../dist/wje-dialog.js';
import '../../dist/wje-orgchart-group.js';
import '../../dist/wje-pagination.js';
import '../../dist/wje-progress-bar.js';
import '../../dist/wje-select.js';
import '../../dist/wje-slider.js';
import '../../dist/wje-step.js';
import '../../dist/wje-stepper.js';
import '../../dist/wje-textarea.js';
import '../../dist/wje-toast.js';

const label = '<em>Design & QA</em>';

/**
 * Check that a text field displays the complete string without creating nested elements.
 * @param node Rendered field.
 * @param [value] Expected text.
 */
function expectText(node, value = label) {
    expect(node.textContent).to.equal(value);
    expect(node.childElementCount).to.equal(0);
}

describe('Literal component text and attributes', () => {
    let translations;

    beforeEach(() => {
        translations = window.translations;
        window.translations = new Map([[document.documentElement.lang, {
            'wj.pagination.of': '<i>of</i>',
            'wj.stepper.button.previous': '<i>Previous</i>',
            'wj.stepper.button.next': '<i>Next</i>',
            'wj.stepper.button.finish': '<i>Finish</i>',
        }]]);
    });

    afterEach(() => {
        window.translations = translations;
    });

    it('keeps the dialog headline literal and projects header, body and footer nodes', async () => {
        const dialog = await fixture(html`
            <wje-dialog headline=${label}>
                <span slot="header">Actions</span><strong>Message</strong><button slot="footer">OK</button>
            </wje-dialog>
        `);
        dialog.htmlDialogBody(dialog.dialog);
        const root = dialog.shadowRoot;
        expectText(root.querySelector('[part="headline"]'));
        expect(root.querySelector('slot[name="header"]').assignedElements()[0]).to.equal(dialog.querySelector('span'));
        expect(root.querySelector('[part="body"] slot').assignedElements()[0]).to.equal(dialog.querySelector('strong'));
        expect(root.querySelector('slot[name="footer"]').assignedElements()[0]).to.equal(dialog.querySelector('button'));
    });

    it('keeps the toast headline literal and preserves formatted content and media slots', async () => {
        const toast = await fixture(html`
            <wje-toast headline=${label}><span slot="media">i</span><strong>Details</strong></wje-toast>
        `);
        const root = toast.shadowRoot;
        expectText(root.querySelector('.headline'));
        expect(root.querySelector('.message slot').assignedElements()[0]).to.equal(toast.querySelector('strong'));
        expect(root.querySelector('slot[name="media"]').assignedElements()[0]).to.equal(toast.querySelector('span'));
    });

    it('restores a literal placeholder after removing the last selected chip', async () => {
        const select = await fixture(html`
            <wje-select multiple max-options="2" placeholder=${label}>
                <template><wje-icon slot="check" name="check"></wje-icon></template>
                <wje-option value="qa">QA</wje-option>
            </wje-select>
        `);
        expectText(select.chips);
        select.selectOption('qa');
        expect(select.chips.querySelector('wje-chip').textContent.trim()).to.equal('QA');
        select.selectOption('qa');
        expectText(select.chips);
    });

    it('keeps the textarea label literal and linked to its control', async () => {
        const field = await fixture(html`<wje-textarea label=${label} value="Review"></wje-textarea>`);
        expectText(field.labelElement);
        expect(field.labelElement.control).to.equal(field.input);
        expect(field.input.value).to.equal('Review');
    });

    it('keeps the org chart title literal while retaining its item slot and click event', async () => {
        const group = await fixture(html`<wje-orgchart-group title=${label}><span>Team</span></wje-orgchart-group>`);
        expectText(group.shadowRoot.querySelector('[part="title"]'));
        expect(group.shadowRoot.querySelector('slot').assignedElements()[0]).to.equal(group.firstElementChild);
        const clicked = oneEvent(group, 'wje-orgchart-group:click');
        group.card.click();
        expect((await clicked).detail.target).to.equal(group);
    });

    it('displays the circular progress label as SVG text and still updates numeric percentages', async () => {
        const bar = await fixture(html`<wje-progress-bar type="circle" progress="<tspan>25</tspan>"></wje-progress-bar>`);
        expectText(bar.shadowRoot.querySelector('svg text'), '<tspan>25</tspan>%');
        bar.setAttribute('progress', '75');
        await waitUntil(() => bar.shadowRoot.querySelector('svg text')?.textContent === '75%');
        expect(bar.shadowRoot.querySelectorAll('svg circle')).to.have.length(2);
    });

    it('treats a programmatic slider bubble value as text and resumes normal range updates', async () => {
        const slider = await fixture(html`<wje-slider bubble value="30"></wje-slider>`);
        expectText(slider.output, '30');
        slider.value = label;
        expectText(slider.output);
        slider.input.value = '60';
        slider.input.dispatchEvent(new Event('input'));
        expectText(slider.output, '60');
        expect(slider.value).to.equal('60');
    });

    it('renders pagination translations as literal text and keeps navigation icons and page changes', async () => {
        const pages = await fixture(html`
            <wje-pagination total-items="22" page-size="10" show-info show-first-button show-last-button></wje-pagination>
        `);
        const root = pages.shadowRoot;
        expectText(root.querySelector('[part="info"]'), '1 - 10 <i>of</i> 22');
        expect(root.querySelector('[part~="first-button"] wje-icon').slot).to.equal('icon-only');
        expect(root.querySelector('slot[name="next-icon"] wje-icon').getAttribute('name')).to.equal('chevron-right');
        root.querySelector('[part~="next-button"]').click();
        await waitUntil(() => root.querySelector('[part="info"]')?.textContent === '11 - 20 <i>of</i> 22');
    });

    it('keeps stepper navigation translations literal and preserves numbered steps', async () => {
        const stepper = await fixture(html`
            <wje-stepper><wje-step label="Details"></wje-step><wje-step label="Review"></wje-step></wje-stepper>
        `);
        const root = stepper.shadowRoot;
        expectText(root.querySelector('slot[name="prev"] wje-button'), '<i>Previous</i>');
        expectText(root.querySelector('slot[name="next"] wje-button'), '<i>Next</i>');
        expectText(root.querySelector('slot[name="finish"] wje-button'), '<i>Finish</i>');
        expect(Array.from(root.querySelectorAll('.step-badge'), badge => badge.textContent)).to.deep.equal(['1', '2']);
    });

    it('preserves separator and collapsed trigger icon names as individual attributes', () => {
        const breadcrumb = document.createElement('wje-breadcrumb');
        breadcrumb.separator = 'arrow title="Review"';
        const separator = breadcrumb.draw().querySelector('[part="separator"] wje-icon');
        expect(separator.getAttribute('name')).to.equal(breadcrumb.separator);
        expect(separator.hasAttribute('title')).to.equal(false);

        const trail = document.createElement('wje-breadcrumbs');
        trail.breakpointCollapseIcon = 'menu" title="Review';
        trail.append(breadcrumb);
        const trigger = breadcrumb.createCollapsedDropdownTrigger(true);
        expect(trigger.slot).to.equal('trigger');
        expect(trigger.firstElementChild.getAttribute('name')).to.equal(trail.breakpointCollapseIcon);
        expect(trigger.firstElementChild.hasAttribute('title')).to.equal(false);
        const defaultTrigger = breadcrumb.createCollapsedDropdownTrigger(false);
        expect(defaultTrigger.firstElementChild.getAttribute('name')).to.equal('dots');
    });

    it('keeps carousel thumbnail URLs intact and omits unavailable sources', async () => {
        const url = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=#cover" title="Review';
        const carousel = await fixture(html`
            <wje-carousel thumbnails navigation>
                <wje-carousel-item><wje-img src=${url}></wje-img></wje-carousel-item>
                <wje-carousel-item><wje-img src="mailto:team@example.org"></wje-img></wje-carousel-item>
                <wje-carousel-item><span>Details</span></wje-carousel-item>
            </wje-carousel>
        `);
        const thumbnails = carousel.shadowRoot.querySelectorAll('wje-thumbnail img');
        expect(thumbnails).to.have.length(3);
        expect(thumbnails[0].getAttribute('src')).to.equal(url);
        expect(thumbnails[0].hasAttribute('title')).to.equal(false);
        expect(thumbnails[1].hasAttribute('src')).to.equal(false);
        expect(thumbnails[2].hasAttribute('src')).to.equal(false);
        expect(carousel.nextButton.querySelector('wje-icon').getAttribute('name')).to.equal('chevron-right');
    });
});
