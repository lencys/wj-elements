import { expect, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import WJElement, { WjElementUtils } from '../../dist/wje-element.js';
import { store, defaultStoreActions } from '../../dist/wje-store.js';
import '../../dist/wje-input.js';
import '../../dist/wje-textarea.js';
import '../../dist/wje-select.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-popup.js';
import '../../dist/wje-routerx.js';
import '../../dist/wje-item.js';

describe('Component data contracts', () => {
    afterEach(() => sinon.restore());

    it('sets and serializes ordinary attributes without adding behavior or unsupported addresses', () => {
        const values = { title: '"Review" & <Due>', 'data-id': 2, href: 'file:///records', onfocus: '', style: 'color:red', srcdoc: 'Preview' };
        const target = document.createElement('a');
        WjElementUtils.setAttributesToElement(target, values);
        const template = document.createElement('template');
        template.innerHTML = `<a ${WjElementUtils.attributesToString(values)}>Link</a>`;
        for (const link of [target, template.content.firstChild]) {
            expect(link.getAttributeNames()).to.deep.equal(['title', 'data-id']);
            expect(link.title).to.equal(values.title);
            expect(link.dataset.id).to.equal('2');
        }
        WjElementUtils.setAttributesToElement(target, { href: '/records' });
        expect(target.getAttribute('href')).to.equal('/records');
        WjElementUtils.setAttributesToElement(target, { href: 'file:///records' });
        expect(target.hasAttribute('href')).to.be.false;
        expect(target.title).to.equal(values.title);
    });

    it('keeps element methods and the constructor intact while reflecting ordinary properties', async () => {
        const item = await fixture(html`<wje-item constructor="Test" refresh="Test" update-complete="pending" data-index="2">
            <span slot="start">A</span><strong>Message</strong>
        </wje-item>`);
        expect(item.constructor).to.equal(customElements.get('wje-item'));
        expect(item.refresh).to.be.a('function');
        expect(item.updateComplete).to.be.instanceOf(Promise);
        expect(item.params).not.to.have.own.property('constructor');
        expect(item.dataIndex).to.equal('2');
        expect(item.shadowRoot.querySelector('slot[name="start"]').assignedElements()[0].textContent).to.equal('A');
        expect(item.shadowRoot.querySelector('[part="inner"] slot').assignedElements()[0].textContent).to.equal('Message');
    });

    it('clones templates without consuming their contents and preserves trusted custom tags', () => {
        const first = document.createElement('template');
        first.content.append(document.createElement('wja-widget'));
        const second = document.createElement('template');
        second.content.append(document.createElement('slot'));
        const combined = WJElement.processTemplates(second, first);
        expect(combined.innerHTML).to.equal('<wja-widget></wja-widget><slot></slot>');
        expect(combined.content.firstChild).not.to.equal(first.content.firstChild);
        expect(second.content.firstChild.localName).to.equal('slot');
    });

    it('keeps application components in both skeleton and final string templates', async () => {
        let finish;
        const content = new Promise(resolve => { finish = resolve; });
        class Widget extends WJElement {
            static get cssStyleSheet() { return ''; }
            setupAttributes() { this.isShadowRoot = 'open'; }
            renderSkeleton() { return '<wja-lms-widget-card loading></wja-lms-widget-card>'; }
            draw() { return content; }
        }
        Widget.define('wja-test-widget');
        const root = await fixture(html`<div></div>`);
        const widget = document.createElement('wja-test-widget');
        widget.setAttribute('skeleton', '');
        widget.skeletonDelay = 0;
        root.append(widget);
        await waitUntil(() => widget.shadowRoot?.querySelector('wja-lms-widget-card[loading]'));
        finish('<wja-lms-widget-card><b>Team</b></wja-lms-widget-card>');
        await widget.updateComplete;
        expect(widget.shadowRoot.querySelector('wja-lms-widget-card > b').textContent).to.equal('Team');
        expect(widget.shadowRoot.querySelector('[loading]')).to.be.null;
    });

    it('copies route definitions without serializing them and keeps the original title', () => {
        const router = document.createElement('wje-router');
        const route = document.createElement('wje-route');
        route.setAttribute('breadcrumb', 'Team <Review>');
        route.setAttribute('constructor', 'Preview');
        router.append(route);
        expect(router.rootElement.firstChild).not.to.equal(route);
        expect(router.routes[0].breadcrumb).to.equal('Team <Review>');
        expect(router.routes[0]).not.to.have.own.property('constructor');
    });

    it('uses own data properties for custom event fields without changing the object prototype', () => {
        for (const tag of ['wje-button', 'wje-menu-item']) {
            const node = document.createElement(tag);
            node.setAttribute('custom-event-__proto__', 'Label');
            node.setAttribute('custom-event-id', '1');
            const fields = node.customEventParameters;
            expect(Object.getPrototypeOf(fields)).to.equal(Object.prototype);
            expect(fields).to.have.own.property('__proto__', 'Label');
            expect(fields.id).to.equal('1');
        }
    });

    it('mirrors popup metadata without copying event attributes initially or on later updates', async () => {
        const popup = await fixture(html`<wje-popup portal data-id="7" onfocus=""><span>Details</span></wje-popup>`);
        popup._mountContentToPortal();
        try {
            expect(popup._portalContainer.dataset.id).to.equal('7');
            expect(popup._portalContainer.hasAttribute('onfocus')).to.be.false;
            popup.setAttribute('onblur', '');
            popup.dataset.id = '8';
            await nextFrame();
            expect(popup._portalContainer.dataset.id).to.equal('8');
            expect(popup._portalContainer.hasAttribute('onblur')).to.be.false;
        } finally {
            popup._restoreContentFromPortal();
        }
    });

    it('retains form values, constraints and reset without forwarding behavior or transport attributes', async () => {
        const form = await fixture(html`<form>
            <wje-input name="person" value="R&amp;D" required maxlength="20" onfocus="" formaction="/other" data-ref="a"></wje-input>
            <wje-textarea name="team" value="QA" required maxlength="20" onfocus="" formaction="/other" data-ref="a"></wje-textarea>
        </form>`);
        for (const control of form.children) {
            await control.updateComplete;
            expect(control.input.hasAttribute('onfocus')).to.be.false;
            expect(control.input.hasAttribute('formaction')).to.be.false;
            expect(control.input.required).to.be.true;
            expect(control.input.maxLength).to.equal(20);
            expect(control.input.dataset.ref).to.equal('a');
            control.value = 'Changed';
        }
        form.reset();
        expect(Object.fromEntries(new FormData(form))).to.deep.equal({ person: 'R&D', team: 'QA' });
    });

    it('treats unusual store keys as data and delivers subscriptions for them', () => {
        const isolated = new store.constructor({ state: {}, reducer: (state, action) => action.payload });
        const callback = sinon.spy();
        isolated.subscribe('__proto__', callback);
        isolated.dispatch({ payload: { ['__proto__']: { label: 'Review' }, hasOwnProperty: 3 } });
        expect(Object.getPrototypeOf(isolated._state)).to.equal(Object.prototype);
        expect(isolated.getState()).to.have.own.property('__proto__').that.deep.equals({ label: 'Review' });
        expect(callback.calledOnce).to.be.true;
        isolated.define('tasks', [{ id: 1, hasOwnProperty: false }, { id: 2 }]);
        isolated.dispatch(defaultStoreActions.deleteAction('tasks')({ id: 1 }));
        expect(isolated.getState().tasks).to.deep.equal([{ id: 2 }]);
    });
});

describe('Option records and requests', () => {
    afterEach(() => sinon.restore());

    it('reads only own arrays, filters duplicates and handles missing records', () => {
        const options = document.createElement('wje-options');
        options.optionArrayPath = 'result.items';
        options.loadedOptions = [{ value: 1 }];
        const data = { result: { items: [null, { value: 1 }, { value: 2 }] } };
        expect(options.processData(options.filterOutDrawnOptions(data))).to.deep.equal([{ value: 2 }]);
        expect(data.result.items).to.have.length(3);
        expect(options.processData(Object.create(data))).to.deep.equal([]);
        expect(options.processData({ result: null })).to.deep.equal([]);
        options.optionArrayPath = 'constructor.items';
        expect(options.processData({ constructor: data.result })).to.deep.equal([]);
        expect(options.filterOutDrawnOptions({})).to.deep.equal({});
    });

    it('uses scalar option values and literal text without logging records', () => {
        const warn = sinon.stub(console, 'warn');
        const select = document.createElement('wje-select');
        const options = document.createElement('wje-options');
        options.itemText = 'text';
        for (const render of [item => select.htmlOption(item), item => options.htmlItem(item)]) {
            const item = render({ value: 0, text: '<em>QA</em>' });
            expect(item.getAttribute('value')).to.equal('0');
            expect(item.textContent).to.equal('<em>QA</em>');
            expect(item.childElementCount).to.equal(0);
            expect(render(Object.create({ text: 'parent' })).textContent).to.equal('');
            expect(render({ value: null, text: {}, internal: 'Example' }).textContent).to.equal('');
        }
        expect(warn.called).to.be.false;
    });

    it('omits unsupported options endpoints without making an API request', async () => {
        const request = sinon.stub(window, 'fetch');
        const options = await fixture(html`<wje-options url="file:///items"></wje-options>`);
        expect(options.loadedOptions).to.deep.equal([]);
        expect(request.called).to.be.false;
    });

    for (const asQuery of [true, false]) {
        it(`keeps a search term in a single ${asQuery ? 'query parameter' : 'path segment'}`, async () => {
            const request = sinon.stub(window, 'fetch').callsFake(() => Promise.resolve(Response.json({ items: [], totalPages: 1 })));
            const options = await fixture(html`<wje-options lazy attached url="/list" option-array-path="items"
                ?search-to-query-params=${asQuery}></wje-options>`);
            const scroll = options.infiniteScroll;
            await scroll.updateComplete;
            const search = 'R&D / A? #';
            options.search = search;
            await waitUntil(() => request.callCount >= 2);
            const url = new URL(request.lastCall.args[0], location.href);
            expect(url.hash).to.equal('');
            expect(url.searchParams.get('page')).to.equal('0');
            expect(url.searchParams.get('size')).to.equal('10');
            if (asQuery) {
                expect(url.pathname).to.equal('/list');
                expect(url.searchParams.get('search')).to.equal(search);
            } else {
                expect(url.pathname).to.equal('/list/' + encodeURIComponent(search));
            }
        });
    }
});
