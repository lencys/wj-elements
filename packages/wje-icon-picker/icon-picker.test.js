import { expect, fixture, html, oneEvent } from '@open-wc/testing';
import sinon from 'sinon';
import { setBasePath } from '../../dist/base-path.js';
import '../../dist/wje-icon.js';
import '../../dist/wje-icon-picker.js';

describe('<wje-icon-picker> catalog data', () => {
    afterEach(() => {
        setBasePath('');
        sinon.restore();
    });

    it('renders catalog names as literal tooltip text and skips malformed records', async () => {
        const name = '<strong>A & B</strong>';
        const tags = {
            sample: { name, tags: ['demo', 23, null], styles: { hasOwnProperty: 'metadata', outline: {} } },
            missing: null,
            incomplete: { name: 'incomplete', tags: [] },
        };
        setBasePath('/catalog');
        const fetch = sinon.stub(window, 'fetch').resolves(new Response(JSON.stringify(tags)));
        const picker = await fixture(html`<wje-icon-picker></wje-icon-picker>`);
        await picker.infiniteScroll.updateComplete;
        expect(fetch.calledWith('/catalog/assets/tags.json')).to.be.true;
        expect(picker.index[0].searchText).to.contain('demo 23');
        expect(picker.shadowRoot.querySelectorAll('.icon-item')).to.have.length(1);
        const tooltip = picker.shadowRoot.querySelector('wje-tooltip');
        await tooltip.updateComplete;
        expect(tooltip.native.textContent).to.equal(name);
        expect(tooltip.native.querySelector('strong')).to.be.null;
        const icon = tooltip.querySelector('wje-icon');
        expect(icon.getAttribute('name')).to.equal(name);
        expect(icon.hasAttribute('filled')).to.be.false;
        picker.clearIconsContainer();
        expect(picker.shadowRoot.querySelector('.icon-items').childElementCount).to.equal(0);
    });

    it('keeps outline and filled selections and ignores inherited variants', async () => {
        const tags = { star: { name: 'star', tags: ['favorite'], styles: { outline: {}, filled: {} } } };
        sinon.stub(window, 'fetch').callsFake((url) =>
            Promise.resolve(new Response(url.endsWith('tags.json') ? JSON.stringify(tags) : '<svg><path/></svg>'))
        );
        const picker = await fixture(html`<wje-icon-picker></wje-icon-picker>`);
        await picker.infiniteScroll.updateComplete;
        const items = picker.shadowRoot.querySelectorAll('.icon-item');
        expect(items).to.have.length(2);
        for (const [index, style] of ['outline', 'filled'].entries()) {
            const selected = oneEvent(picker, 'wje-icon-picker:select');
            items[index].click();
            const { detail } = await selected;
            expect(detail.name).to.equal('star');
            expect(detail.icon.hasAttribute('filled')).to.equal(style === 'filled');
            expect(picker.type).to.equal(style);
        }

        const variants = Object.create({ filled: {} });
        variants.outline = {};
        const entry = { name: 'star', styles: variants };
        expect(picker.convertObject([entry])).to.have.length(1);
        expect(picker.dataToHtml(entry).querySelector('wje-icon').hasAttribute('filled')).to.be.false;
    });

    it('leaves the picker empty for unsupported catalog URLs without initiating a request', async () => {
        setBasePath('mailto:catalog@example.test');
        const fetch = sinon.stub(window, 'fetch');
        const picker = await fixture(html`<wje-icon-picker icon="star"></wje-icon-picker>`);
        await picker.infiniteScroll.updateComplete;
        expect(fetch.called).to.be.false;
        expect(picker.shadowRoot.querySelector('.icon-item')).to.be.null;
    });

    it('ignores a failed response even if its body resembles a catalog', async () => {
        const tags = { star: { name: 'star', tags: [], styles: { outline: {} } } };
        sinon.stub(window, 'fetch').resolves(new Response(JSON.stringify(tags), { status: 404 }));
        const picker = await fixture(html`<wje-icon-picker></wje-icon-picker>`);
        await picker.infiniteScroll.updateComplete;
        expect(picker.index).to.be.empty;
        expect(picker.shadowRoot.querySelector('.icon-item')).to.be.null;
    });
});
