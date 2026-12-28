import { expect, fixture, html, nextFrame, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import '../../dist/wje-input.js';
import '../../dist/wje-kanban.js';
import '../../dist/wje-options.js';
import '../../dist/wje-popup.js';

describe('WJElement moves during the first render', () => {
    afterEach(() => sinon.restore());

    /**
     * Opens a real portal while the first page is pending, then finishes that request.
     * @param element Board or option list placed inside the popup.
     * @param items Records returned by the pending request.
     * @returns A promise that resolves after the moved component finishes rendering.
     */
    async function loadInPortal(element, items) {
        const popup = await fixture(html`<wje-popup portal><button slot="anchor">Open</button></wje-popup>`);
        const page = sinon.promise();
        const getPages = sinon.stub(element, 'getPages').returns(page);
        popup.append(element);
        await waitUntil(() => getPages.called);

        const initial = element.updateComplete;
        popup.show(false);
        expect(popup._portalContainer.contains(element)).to.be.true;
        // Let any render scheduled by the move start before releasing the first page.
        await nextFrame();
        page.resolve(items);
        await Promise.all([initial, element.updateComplete]);
        expect(getPages.callCount).to.equal(1);
        expect(getComputedStyle(element).visibility).to.equal('visible');
    }

    it('keeps the Kanban selection consistent with the displayed card after a move during beforeDraw', async () => {
        const board = document.createElement('wje-kanban');
        const item = { id: '7', body: 'Review', status: { name: 'Today' } };
        await loadInPortal(board, [item]);

        const pool = board.shadowRoot.querySelector('.pool');
        const card = pool.querySelector('.card');
        expect(card.dataset.id).to.equal(item.id);
        board.updateSelectedCards(pool, true);
        expect(board.selectedCards).to.deep.equal([card]);
        expect(board.selectedItems).to.deep.equal([item]);
    });

    it('appends options and emits the load event only once after a move during draw', async () => {
        const options = document.createElement('wje-options');
        const loaded = sinon.spy();
        options.addEventListener('wje-options:load', loaded);
        await loadInPortal(options, [{ value: 'blue', text: 'Blue' }]);

        expect([...options.querySelectorAll('wje-option')].map(option => option.value)).to.deep.equal(['blue']);
        expect(loaded.callCount).to.equal(1);
    });

    it('resolves the original updateComplete only when the moved input is ready', async () => {
        const root = await fixture(html`<div><section></section><section></section></div>`);
        const [from, to] = root.children;
        const input = document.createElement('wje-input');
        from.append(input);
        const initial = input.updateComplete;
        to.append(input);

        await initial;
        expect(input.shadowRoot?.querySelector('input')).to.exist;
        expect(getComputedStyle(input).visibility).to.equal('visible');
    });
});

describe('WJElement reconnection during the first render', () => {
    let element;

    afterEach(() => {
        element.remove();
        sinon.restore();
    });

    /**
     * Completes the second mount before delivering the stale response to the first.
     * @param previous Records requested before removal.
     * @param current Records requested after reconnection.
     * @returns A promise that resolves after both responses have been processed.
     */
    async function reconnect(previous, current) {
        const first = sinon.promise();
        const second = sinon.promise();
        const getPages = sinon.stub(element, 'getPages');
        getPages.onFirstCall().returns(first);
        getPages.onSecondCall().returns(second);
        document.body.append(element);
        await waitUntil(() => getPages.calledOnce);

        element.remove();
        document.body.append(element);
        await waitUntil(() => getPages.calledTwice);
        second.resolve(current);
        await element.updateComplete;
        first.resolve(previous);
        await nextFrame();
        expect(getPages.callCount).to.equal(2);
    }

    it('keeps the reconnected board, response and selection in sync after a late first page', async () => {
        element = document.createElement('wje-kanban');
        const oldCard = { id: '1', body: 'Old', status: { name: 'Today' } };
        const card = { id: '2', body: 'New', status: { name: 'Today' } };
        await reconnect([oldCard], [card]);

        const pool = element.shadowRoot.querySelector('.pool');
        expect(pool.querySelector('.card').dataset.id).to.equal(card.id);
        expect(element.response).to.deep.equal([card]);
        element.updateSelectedCards(pool, true);
        expect(element.selectedCards.map(node => node.dataset.id)).to.deep.equal([card.id]);
        expect(element.selectedItems).to.deep.equal([card]);
    });

    it('only appends, stores and announces options requested after reconnection', async () => {
        element = document.createElement('wje-options');
        const option = { value: 'blue', text: 'Blue' };
        const loads = [];
        element.addEventListener('wje-options:load', () => {
            loads.push(element.loadedOptions.map(item => item.value));
        });
        await reconnect([{ value: 'red', text: 'Red' }], [option]);

        expect(loads).to.deep.equal([['blue']]);
        expect(element.loadedOptions).to.deep.equal([option]);
        expect([...element.querySelectorAll('wje-option')].map(node => node.value)).to.deep.equal(['blue']);
    });
});
