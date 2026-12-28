import { expect, fixture, html, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import { registerIconLibrary, unregisterIconLibrary } from '../../dist/wje-icon-library.js';
import '../../dist/wje-icon.js';

const sample = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="100%">
    <title>Project</title>
    <style>path { opacity: 0.6 }</style>
    <path d="M0 0L8 8" stroke="#246" style="opacity:0.6">
        <animate attributeName="opacity" values="0;1" dur="2s"/>
    </path>
</svg>`;

describe('<wje-icon> SVG rendering', () => {
    const OriginalObserver = window.IntersectionObserver;
    const observers = new WeakMap();

    beforeEach(() => {
        window.IntersectionObserver = class {
            constructor(callback) {
                this.callback = callback;
            }
            observe(target) {
                observers.set(target, this);
            }
            disconnect() {}
        };
    });

    afterEach(() => {
        window.IntersectionObserver = OriginalObserver;
        unregisterIconLibrary('project');
        sinon.restore();
    });

    /** Enter the viewport and wait for the lazy load to finish. */
    async function show(icon) {
        const target = icon.shadowRoot.querySelector('.native-icon');
        const observer = observers.get(target);
        await observer.callback([{ target, isIntersecting: true }], observer);
        return target.firstElementChild;
    }

    /** Check the shared static SVG subset and the public styling part. */
    function expectProject(svg) {
        expect(svg).to.be.instanceOf(SVGSVGElement);
        expect(svg.getAttribute('part')).to.equal('svg');
        expect(svg.getAttribute('viewBox')).to.equal('0 0 16 16');
        expect(svg.querySelector('title').textContent).to.equal('Project');
        expect(svg.querySelector('path').getAttribute('stroke')).to.equal('#246');
        expect(svg.querySelector('style, [style], animate')).to.be.null;
    }

    it('renders the packaged outline and filled icons and their accessible label', async () => {
        const icon = await fixture(html`<wje-icon name="alarm" label="Alarm"></wje-icon>`);
        expect(icon.shadowRoot.querySelector('svg')).to.be.null;
        const outline = await show(icon);
        expect(outline.getAttribute('stroke')).to.equal('currentColor');
        expect(icon.getAttribute('aria-label')).to.equal('Alarm');

        icon.setAttribute('filled', '');
        await waitUntil(() => !outline.isConnected);
        const filled = await show(icon);
        expect(filled.getAttribute('fill')).to.equal('currentColor');
        expect(filled.querySelector('path')).to.exist;
    });

    for (const [encoding, source] of [
        ['utf8', `data:image/svg+xml;utf8,${sample}`],
        ['percent', `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sample)}`],
        ['base64', `data:image/svg+xml;base64,${btoa(sample)}`],
    ]) {
        it(`renders only static SVG from ${encoding} data without fetching`, async () => {
            const fetch = sinon.stub(window, 'fetch');
            const icon = await fixture(html`<wje-icon src=${source} name="alarm"></wje-icon>`);
            expectProject(await show(icon));
            expect(fetch.called).to.be.false;
        });
    }

    it('applies the SVG policy to blob sources', async () => {
        const source = URL.createObjectURL(new Blob([sample], { type: 'image/svg+xml' }));
        try {
            const icon = await fixture(html`<wje-icon src=${source}></wje-icon>`);
            expectProject(await show(icon));
        } finally {
            URL.revokeObjectURL(source);
        }
    });

    it('loads a registered external library once and clones an independent SVG for each icon', async () => {
        const source = 'https://icons.example.test/filled/star.svg';
        const resolver = sinon.stub().returns(new URL(source));
        registerIconLibrary('project', { resolver });
        const fetch = sinon.stub(window, 'fetch').resolves(new Response(sample));
        const first = await fixture(html`<wje-icon library="project" name="star" filled></wje-icon>`);
        const second = await fixture(html`<wje-icon src=${source}></wje-icon>`);
        expect(resolver.calledWith('star', 'filled')).to.be.true;
        expect(fetch.called).to.be.false;
        const [a, b] = await Promise.all([show(first), show(second)]);
        expect(fetch.calledOnceWith(source)).to.be.true;
        expectProject(a);
        expectProject(b);
        a.querySelector('path').remove();
        expect(b.querySelector('path')).to.exist;
    });

    it('keeps a bare src token from overriding a registered icon name', async () => {
        const resolver = sinon.stub().returns(`data:image/svg+xml,${encodeURIComponent(sample)}`);
        registerIconLibrary('project', { resolver });
        const icon = await fixture(html`<wje-icon library="project" src="logo" name="brand-v2"></wje-icon>`);
        expectProject(await show(icon));
        expect(resolver.calledWith('brand-v2', 'outline')).to.be.true;
    });

    it('skips unsupported direct and resolved URLs, unknown libraries and malformed data', async () => {
        const fetch = sinon.stub(window, 'fetch');
        registerIconLibrary('project', { resolver: () => 'mailto:team@example.test' });
        for (const markup of [
            html`<wje-icon src="data:text/plain,example"></wje-icon>`,
            html`<wje-icon src="data:image/svg+xml;base64,?"></wje-icon>`,
            html`<wje-icon library="project" name="star"></wje-icon>`,
            html`<wje-icon library="unknown" name="star"></wje-icon>`,
            html`<wje-icon name="bad name"></wje-icon>`,
        ]) {
            expect(await show(await fixture(markup))).to.be.null;
        }
        expect(fetch.called).to.be.false;
    });

    it('leaves non-SVG responses empty and retries after a failed request', async () => {
        const fetch = sinon.stub(window, 'fetch');
        fetch.onFirstCall().resolves(new Response('<p>Not available</p>'));
        fetch.onSecondCall().rejects(new Error('Offline'));
        fetch.onThirdCall().resolves(new Response(sample));
        const create = () => fixture(html`<wje-icon src="/icons/retry.svg"></wje-icon>`);
        expect(await show(await create())).to.be.null;
        expect(await show(await create())).to.be.null;
        expectProject(await show(await create()));
    });

    it('ignores a late response after the source changes', async () => {
        const pending = sinon.promise();
        sinon.stub(window, 'fetch').returns(pending);
        const icon = await fixture(html`<wje-icon src="/icons/old.svg"></wje-icon>`);
        const previous = icon.shadowRoot.querySelector('.native-icon');
        const loading = show(icon);
        icon.setAttribute('src', `data:image/svg+xml,${encodeURIComponent(sample)}`);
        await waitUntil(() => !previous.isConnected);
        const current = await show(icon);
        pending.resolve(new Response('<svg><circle r="4"/></svg>'));
        await loading;
        expectProject(current);
        expect(icon.shadowRoot.querySelector('svg')).to.equal(current);
    });
});
