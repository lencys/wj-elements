import { expect, fixture, html, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import { safeUrl } from './url.js';
import { sanitizeHtml, sanitizeSvg } from './security.js';
import '../../dist/wje-stepper.js';
import '../../dist/wje-tooltip.js';
import '../../dist/wje-img.js';
import '../../dist/wje-breadcrumb.js';
import '../../dist/wje-button.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-tab.js';

describe('Formatted content', () => {
    afterEach(() => sinon.restore());

    it('renders simple labels as text and still decodes HTML character references once', () => {
        const plain = sanitizeHtml('  Ponuka > Detail  ');
        expect(plain.firstChild.nodeType).to.equal(Node.TEXT_NODE);
        expect(plain.textContent).to.equal('  Ponuka > Detail  ');
        expect(sanitizeHtml('').childNodes).to.have.length(0);
        const encoded = sanitizeHtml('&lt;strong&gt;R&amp;D&lt;/strong&gt;');
        expect(encoded.textContent).to.equal('<strong>R&D</strong>');
        expect(encoded.childElementCount).to.equal(0);
    });

    it('keeps rich text, WJ status images and normal links but omits embedded controls and foreign markup', () => {
        const content = sanitizeHtml(`<strong data-label="qa">R&amp;D</strong>
            <wje-status><wje-img alt="Member" src="/avatar.png"></wje-img></wje-status>
            <wje-icon name="check" filled></wje-icon><a href="/detail">Detail</a>
            <a href="file:///notes.txt">Notes</a><img src="data:text/plain,notes" alt="Notes">
            <em style="color:green" onclick="">Text</em><input value="Sample"><svg><circle/></svg>`);
        expect(content.querySelector('strong').textContent).to.equal('R&D');
        expect(content.querySelector('strong').dataset.label).to.equal('qa');
        expect(content.querySelector('wje-status wje-img').getAttribute('src')).to.equal('/avatar.png');
        expect(content.querySelector('wje-icon[filled]').getAttribute('name')).to.equal('check');
        expect(content.querySelectorAll('a[href]')).to.have.length(1);
        expect(content.querySelector('a').getAttribute('href')).to.equal('/detail');
        expect(content.querySelector('img[src], [style], [onclick], input, svg')).to.be.null;
        expect(content.querySelector('em').textContent).to.equal('Text');
    });

    it('keeps the original tooltip slots and filters HTML returned by async beforeShow', async () => {
        const tooltip = await fixture(html`<wje-tooltip content="<strong>Ready</strong><input>"><span>Help</span></wje-tooltip>`);
        const slot = tooltip.native.querySelector('slot[name="start"]');
        expect(tooltip.native.querySelector('strong').textContent).to.equal('Ready');
        expect(tooltip.native.querySelector('input')).to.be.null;
        const show = sinon.stub(tooltip.popup, 'show');
        tooltip.onShow();
        await waitUntil(() => show.calledOnce);
        expect(tooltip.native.querySelector('slot[name="start"]')).to.equal(slot);
        tooltip.beforeShow = async () => '<i style="color:red">Updated</i><form><input></form>';
        tooltip.onShow();
        await waitUntil(() => show.calledTwice);
        expect(tooltip.native.querySelector('i').textContent).to.equal('Updated');
        expect(tooltip.native.querySelector('form, input, [style]')).to.be.null;
    });

    it('sanitizes step strings and preserves trusted DOM identity on replacement', () => {
        const stepper = document.createElement('wje-stepper');
        const step = document.createElement('div');
        stepper.steps = [step];
        stepper.renderStepContent(0, '<span>Review</span><style></style><input>');
        expect(step.childElementCount).to.equal(1);
        expect(step.firstChild.textContent).to.equal('Review');
        const field = document.createElement('input');
        stepper.renderStepContent(0, field, { replace: true });
        expect(step.firstChild).to.equal(field);
        stepper.renderStepContent(0, '<b>Next</b>');
        expect(step.lastChild.textContent).to.equal('Next');
    });

    it('preserves local SVG geometry, gradients and symbols while removing external references', () => {
        const svg = sanitizeSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
            <defs><linearGradient id="tint"><stop stop-color="#fff" offset="0"/></linearGradient>
            <symbol id="shape"><rect width="8" height="8"/></symbol></defs>
            <use href="#shape" fill="url(#tint)" stroke="rgb(0, 80, 50)" />
            <use href="https://example.test/icons.svg#other" fill="url(https://example.test/paint.svg#color)" />
            <path clip-path="url(other.svg#clip)" d="M1 1L4 4"/>
            <image href="photo.png"/><foreignObject><p>Text</p></foreignObject></svg>`);
        expect(svg.querySelector('linearGradient stop').getAttribute('stop-color')).to.equal('#fff');
        const [local, external] = svg.querySelectorAll('use');
        expect(local.getAttribute('href')).to.equal('#shape');
        expect(local.getAttribute('fill')).to.equal('url(#tint)');
        expect(local.getAttribute('stroke')).to.equal('rgb(0, 80, 50)');
        expect(external.hasAttribute('href') || external.hasAttribute('fill')).to.be.false;
        expect(svg.querySelector('path').hasAttribute('clip-path')).to.be.false;
        expect(svg.querySelector('image, foreignObject, p')).to.be.null;
    });

    it('rejects mixed and invalid root elements', () => {
        expect(sanitizeSvg('<svg></svg><svg></svg>')).to.be.null;
        expect(sanitizeSvg('<p>Empty</p>')).to.be.null;
        expect(sanitizeSvg(null)).to.be.null;
    });
});

describe('URL destinations', () => {
    it('keeps relative URLs and restricts credentials, schemes and data types by context', () => {
        for (const context of ['link', 'api', 'icon', 'image']) {
            expect(safeUrl(' ../settings?q=Test%20case ', context)).to.equal('../settings?q=Test%20case');
            expect(safeUrl(new URL('https://example.test/x'), context)).to.equal('https://example.test/x');
            for (const value of ['file:///notes', 'https://reader@example.test/x', 'https://[', 'data:text/plain,note', '', null]) {
                expect(safeUrl(value, context)).to.be.null;
            }
        }
        expect(safeUrl('tel:1234')).to.equal('tel:1234');
        expect(safeUrl('tel:1234', 'api')).to.be.null;
        expect(safeUrl('data:image/svg+xml,<svg/>', 'image')).to.be.null;
        expect(safeUrl('data:image/png;base64,AA==', 'icon')).to.be.null;
        expect(safeUrl('blob:https://example.test/1', 'api')).to.be.null;
    });

    for (const tag of ['wje-button', 'wje-menu-item', 'wje-breadcrumb']) {
        it(`removes a disallowed link and restores an ordinary link in ${tag}`, async () => {
            const container = await fixture(html`<div></div>`);
            const link = document.createElement(tag);
            link.setAttribute('href', '/report');
            container.append(link);
            await link.updateComplete;
            const anchor = () => link.shadowRoot.querySelector('a');
            expect(anchor().getAttribute('href')).to.equal('/report');
            link.setAttribute('href', 'file:///notes');
            await waitUntil(() => !anchor()?.hasAttribute('href'));
            link.setAttribute('href', 'mailto:team@example.test');
            await waitUntil(() => anchor()?.getAttribute('href') === 'mailto:team@example.test');
        });
    }

    it('retains tab fragment navigation while dropping non-web file routes', () => {
        const tab = document.createElement('wje-tab');
        tab.route = 'file:///report';
        expect(tab.draw().querySelector('a').hasAttribute('href')).to.be.false;
        tab.panel = 'overview';
        expect(tab.draw().querySelector('a').getAttribute('href')).to.equal('#overview');
    });

    it('omits unsupported direct and lazy image URLs and logs no image address', async () => {
        const direct = await fixture(html`<wje-img src="data:text/plain,preview" no-lazy></wje-img>`);
        expect(direct.native.hasAttribute('src')).to.be.false;
        const lazy = document.createElement('wje-img');
        lazy.loader = 'mailto:example@example.test';
        lazy.draw();
        expect(lazy.native.hasAttribute('src')).to.be.false;
        const log = sinon.stub(console, 'error');
        try {
            direct.actions.log();
            expect(log.firstCall.args).to.deep.equal(['Image could not be loaded.']);
            expect(direct.actions.constructor).to.be.undefined;
        } finally {
            log.restore();
        }
    });
});
