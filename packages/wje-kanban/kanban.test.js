import { expect, fixture, html, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import '../../dist/wje-kanban.js';

describe('<wje-kanban> data rendering', () => {
    let request;

    beforeEach(() => {
        request = sinon.stub(window, 'fetch');
    });

    afterEach(() => sinon.restore());

    /**
     * Mounts the built board with a local JSON response.
     * @param cards Response to return from the endpoint.
     * @returns Rendered board.
     */
    async function renderBoard(cards) {
        request.resolves(Response.json(cards));
        const board = await fixture(html`<wje-kanban url="/api/cards?board=7" size="10"></wje-kanban>`);
        await board.updateComplete;
        return board;
    }

    it('renders markup and entities literally and keeps identifiers, checkboxes and menu actions', async () => {
        const item = { id: 'Task "1" [A]', status: { name: '<i>Today</i>' }, body: '<b>Review</b> &amp; publish' };
        const board = await renderBoard([item]);
        const pool = board.shadowRoot.querySelector('.pool');
        const card = pool.querySelector('.card');
        expect(request.firstCall.args[0]).to.equal('/api/cards?board=7&page=0&size=10');
        expect(pool.querySelector('h4').textContent).to.equal(item.status.name);
        expect(pool.querySelector('i, b')).to.be.null;
        expect(card.dataset.id).to.equal(item.id);
        expect(card.draggable).to.be.true;
        expect(card.querySelector('wje-checkbox.select-card')).to.exist;
        expect(card.querySelector(':scope > div').textContent).to.equal(item.body);
        expect(pool.querySelector('wje-button[slot="trigger"] wje-icon').getAttribute('name')).to.equal('dots-vertical');
        expect([...pool.querySelectorAll('wje-menu-item')].map((el) => el.dataset.action))
            .to.deep.equal(['rename-pool', 'move-left', 'move-right']);
        board.updateSelectedCards(pool, true);
        expect(board.selectedItems).to.deep.equal([item]);
    });

    it('keeps renamed titles as text while updating the item count', async () => {
        const board = await renderBoard([{ id: 1, body: 'Read', status: { name: 'Today' } }]);
        const pool = board.shadowRoot.querySelector('.pool');
        sinon.stub(window, 'prompt').returns('<em>Later</em>');
        board.renamePool(pool);
        const title = pool.querySelector('h4');
        expect(title.textContent).to.equal('<em>Later</em> (1 položiek)');
        expect(title.querySelector('em')).to.be.null;
        expect(title.querySelector('.item-count').textContent).to.equal('1');
    });

    it('groups column names independently of object properties and skips invalid entries', async () => {
        const names = ['constructor', 'hasOwnProperty', '__proto__', 'constructor'];
        const cards = names.map((name, id) => ({ id: String(id), body: id, status: { name } }));
        const board = await renderBoard([null, {}, { status: { name: {} } }, ...cards]);
        const pools = [...board.shadowRoot.querySelectorAll('.pool')];
        expect(pools.map((pool) => pool.querySelector('h4').textContent)).to.deep.equal(names.slice(0, 3));
        expect(pools.map((pool) => pool.querySelector('.item-count').textContent)).to.deep.equal(['2', '1', '1']);
        expect(pools[0].querySelector('.card > div').textContent).to.equal('0');
        board.updateSelectedCards(pools[0], true);
        expect(board.selectedItems).to.deep.equal([cards[0], cards[3]]);
    });

    it('moves the original dragged card without parsing its id or trusting the drop text', async () => {
        const board = await renderBoard([
            { id: 'Ref [A]', body: 'Review', status: { name: 'Today' } },
            { id: '2', body: 'Archive', status: { name: 'Done' } },
        ]);
        const [today, done] = board.shadowRoot.querySelectorAll('.pool');
        const card = today.querySelector('.card');
        const dataTransfer = new DataTransfer();
        card.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer }));
        expect(dataTransfer.getData('text/plain')).to.equal('Ref [A]');
        dataTransfer.setData('text/plain', '2');
        done.dispatchEvent(new DragEvent('drop', { bubbles: true, dataTransfer }));
        card.dispatchEvent(new DragEvent('dragend', { bubbles: true, dataTransfer }));
        expect(card.closest('.pool')).to.equal(done);
        expect(board.isDragging).to.be.false;
        await waitUntil(() => done.querySelector('.item-count').textContent === '2');
        expect(today.querySelector('.item-count').textContent).to.equal('0');
    });

    it('leaves the board empty without requesting a non-HTTP endpoint', async () => {
        const board = await fixture(html`<wje-kanban url="ftp://assets.invalid/cards"></wje-kanban>`);
        await board.updateComplete;
        expect(request.called).to.be.false;
        expect(board.shadowRoot.querySelector('.pool')).to.be.null;
    });

    it('ignores a non-array response and preserves application-defined card rendering', async () => {
        const board = await renderBoard({ message: 'No cards' });
        expect(board.shadowRoot.querySelector('.pool')).to.be.null;
        const item = { id: 7, body: 'Read', status: { name: 'Today' } };
        board.response = [item];
        board.customForeach = (pool, items) => {
            const title = document.createElement('strong');
            title.textContent = items[0].body;
            pool.querySelector('.pool-content').append(title);
        };
        expect(board.draw().querySelector('strong').textContent).to.equal(item.body);
    });
});
