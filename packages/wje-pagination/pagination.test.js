import { expect, fixture, aTimeout, oneEvent, waitUntil } from '@open-wc/testing';
import '../../dist/wje-pagination.js';
import { paginate } from './service/service.js';

describe('Pagination Component', () => {
    /**
     * Reads the rendered page numbers and ellipses in navigation order.
     * @param el Pagination element.
     * @returns Visible range with gaps.
     */
    function visiblePages(el) {
        const items = el.shadowRoot.querySelectorAll('[part~="page-number"], [part="dots"]');
        return Array.from(items, item => item.textContent || '…').join(' ');
    }

    it('can change the number of siblings without changing the current page or emitting a page change', async () => {
        const el = await fixture(
            '<wje-pagination total-items="120" page-size="10" page="5" sibling-count="2"></wje-pagination>'
        );
        let changes = 0;
        el.addEventListener('wje-pagination:page-change', () => changes++);
        expect(el.siblingCount).to.equal(2);
        expect(visiblePages(el)).to.equal('1 … 4 5 6 7 8 … 12');

        el.siblingCount = 1;
        await waitUntil(() => visiblePages(el) === '1 … 5 6 7 … 12');
        expect(el.getAttribute('sibling-count')).to.equal('1');
        expect(el.shadowRoot.querySelector('[aria-current="page"]').textContent).to.equal('6');
        el.setAttribute('sibling-count', '0');
        await waitUntil(() => visiblePages(el) === '1 … 6 … 12');
        el.siblingCount = null;
        await waitUntil(() => visiblePages(el) === '1 2 3 4 5 6 7 8 9 10 11 12');
        expect(el.hasAttribute('sibling-count')).to.be.false;
        expect(el.page).to.equal(5);
        expect(changes).to.equal(0);
    });

    it('shifts the range at the edges and skips ellipses when all pages fit', async () => {
        const el = await fixture(
            '<wje-pagination total-items="120" page-size="10" sibling-count="1"></wje-pagination>'
        );
        expect(visiblePages(el)).to.equal('1 2 3 4 … 12');
        el.page = 11;
        await waitUntil(() => visiblePages(el) === '1 … 9 10 11 12');
        expect(el.shadowRoot.querySelector('[aria-current="page"]').textContent).to.equal('12');
        el.page = 0;
        el.totalItems = 50;
        await waitUntil(() => visiblePages(el) === '1 2 3 4 5');
    });

    it('uses max-pages for invalid sibling counts and keeps the last page for even max-pages', async () => {
        const el = await fixture(
            '<wje-pagination total-items="120" page-size="10" max-pages="4" page="4"></wje-pagination>'
        );
        expect(visiblePages(el)).to.equal('1 … 4 5 6 … 12');
        el.page = 5;
        await waitUntil(() => visiblePages(el) === '1 … 5 6 7 … 12');
        for (const invalid of ['', '-1', '1.5', 'text']) {
            el.setAttribute('sibling-count', invalid);
            expect(el.siblingCount).to.equal(null);
        }
        expect(paginate(120, 6, 10, 1).pages).to.deep.equal([6]);
    });

    it('projects custom navigation icons and retains button labels, navigation and fallback icons', async () => {
        const el = await fixture(`
            <wje-pagination total-items="120" page-size="10" page="5" sibling-count="1">
                <wje-icon slot="previous-icon" name="arrow-left"></wje-icon>
                <wje-icon slot="next-icon" name="arrow-right"></wje-icon>
            </wje-pagination>
        `);
        for (const [direction, fallback, page] of [['previous', 'chevron-left', 4], ['next', 'chevron-right', 5]]) {
            const button = el.shadowRoot.querySelector(`[part~="${direction}-button"]`);
            const slot = button.querySelector('slot');
            const icon = el.querySelector(`[slot="${direction}-icon"]`);
            expect(slot.assignedElements()).to.deep.equal([icon]);
            expect(button.getAttribute('label')).to.equal(button.title);
            const change = oneEvent(el, 'wje-pagination:page-change');
            icon.click();
            expect((await change).detail.page).to.equal(page);
            await waitUntil(() => !button.isConnected);
            icon.remove();
            const currentSlot = el.shadowRoot.querySelector(`slot[name="${direction}-icon"]`);
            expect(currentSlot.assignedElements({ flatten: true })[0].getAttribute('name')).to.equal(fallback);
        }
    });

    it('should set and get the page attribute correctly', async () => {
        const el = await fixture('<wje-pagination total-items="100" page="2"></wje-pagination>');

        expect(el.page).to.equal(2);
    });

    it('should set and get the maxPages attribute correctly', async () => {
        const el = await fixture('<wje-pagination total-items="100" max-pages="5"></wje-pagination>');

        expect(el.maxPages).to.equal(5);
    });

    it('should set and get the pageSize attribute correctly', async () => {
        const el = await fixture('<wje-pagination total-items="100" page-size="10"></wje-pagination>');

        expect(el.pageSize).to.equal(10);
    });

    it('should set and get the totalItems attribute correctly', async () => {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');

        expect(el.totalItems).to.equal(100);
    });

    it('should render the first button when showFirstButton is true', async () => {
        const el = await fixture('<wje-pagination total-items="100" show-first-button></wje-pagination>');

        const firstButton = el.shadowRoot.querySelector('wje-button[title="wj.pagination.first"]');
        expect(firstButton).to.not.be.null;
    });

    it('should not render the first button when showFirstButton is false', async () => {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');

        const firstButton = el.shadowRoot.querySelector('wje-button[title="wj.pagination.first"]');
        expect(firstButton).to.be.null;
    });

    it('should render the first button when showLastButton is true', async () => {
        const el = await fixture('<wje-pagination total-items="100" show-last-button></wje-pagination>');

        const button = el.shadowRoot.querySelector('wje-button[title="wj.pagination.last"]');
        expect(button).to.not.be.null;
    });

    it('should not render the first button when showLastButton is false', async () => {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');

        const button = el.shadowRoot.querySelector('wje-button[title="wj.pagination.last"]');
        expect(button).to.be.null;
    });

    it('should set and get the showInfo attribute correctly', async () => {
        const el = await fixture('<wje-pagination total-items="100" show-info></wje-pagination>');
        expect(el.showInfo).to.be.true;
    });

    it('should update pagination object when attributes change', async () => {
        const el = await fixture(
            '<wje-pagination total-items="100" page="2" page-size="10" max-pages="5"></wje-pagination>'
        );
        expect(el.paginateObj).to.deep.equal(paginate(100, 3, 10, 5));
    });

    it('should update paginateObj when totalItems changes', async () => {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');

        expect(el.paginateObj.totalItems).to.equal(100); // Skontrolujte správne hodnoty
    });

    it('should render shadowRoot and include pagination button Prev', async function () {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');
        expect(el.shadowRoot).to.not.be.undefined;

        const button = el.shadowRoot.querySelector('wje-button[title="wj.pagination.prev"]');
        expect(button).to.not.be.null;

        // Overte napríklad jeho disabled stav
        expect(button.hasAttribute('disabled')).to.be.true;
    });

    it('should render shadowRoot and include pagination button Next', async function () {
        const el = await fixture('<wje-pagination total-items="100"></wje-pagination>');
        expect(el.shadowRoot).to.not.be.undefined;

        const button = el.shadowRoot.querySelector('wje-button[title="wj.pagination.next"]');
        expect(button).to.not.be.null;

        expect(button.hasAttribute('disabled')).to.be.false;
    });

    it('sets accessible labels through the button label API', async () => {
        const el = await fixture(
            '<wje-pagination total-items="100" show-first-button show-last-button></wje-pagination>'
        );
        const buttons = ['first', 'previous', 'next', 'last'].map((name) =>
            el.shadowRoot.querySelector(`[part~="${name}-button"]`)
        );

        buttons.forEach((button) => {
            expect(button).to.exist;
            expect(button.getAttribute('label')).to.equal(button.title);
        });
    });

    it('sets navigation role on host and aria-current on current page', async () => {
        const el = await fixture('<wje-pagination total-items="100" page="0"></wje-pagination>');
        await el.updateComplete;

        expect(el.getAttribute('role')).to.equal('navigation');

        const pageButtons = Array.from(el.shadowRoot.querySelectorAll('wje-button'))
          .filter((btn) => btn.textContent?.trim() === '1');
        expect(pageButtons.length).to.be.greaterThan(0);
        expect(pageButtons[0].getAttribute('aria-current')).to.equal('page');
    });

    it('shows correct item range in info for middle and last page', async () => {
        const el = await fixture(
            '<wje-pagination total-items="30" page-size="6" page="1" show-info></wje-pagination>'
        );
        await el.updateComplete;

        const info = el.shadowRoot.querySelector('.info');
        expect(info).to.exist;
        expect(info.textContent.replace(/\s+/g, ' ').trim()).to.include('7 - 12');

        const last = await fixture(
            '<wje-pagination total-items="30" page-size="6" page="4" show-info></wje-pagination>'
        );
        await last.updateComplete;
        const infoAfter = last.shadowRoot.querySelector('.info');
        expect(infoAfter.textContent.replace(/\s+/g, ' ').trim()).to.include('25 - 30');
    });

    it('groups page-size and info controls and exposes styling parts', async () => {
        const el = await fixture(
            '<wje-pagination total-items="231" page-size="10" show-info show-page-size-options></wje-pagination>'
        );
        await el.updateComplete;

        expect(el.shadowRoot.querySelector('[part="summary"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part="page-size"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part="page-size-label"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part="page-size-select"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part="info"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part="pages"]')).to.exist;
        expect(el.shadowRoot.querySelector('[part~="page-button"]')).to.exist;
    });

    it('portals the page-size options outside the pagination container', async () => {
        const el = await fixture(
            '<wje-pagination total-items="231" page-size="10" show-page-size-options></wje-pagination>'
        );
        await el.updateComplete;

        const select = el.shadowRoot.querySelector('[part="page-size-select"]');

        expect(select.hasAttribute('portaled')).to.be.true;
    });

    it('stacks the pagination below its md container width', async () => {
        const el = await fixture(
            '<wje-pagination style="width: 600px" total-items="231" page-size="10" show-info show-page-size-options></wje-pagination>'
        );
        await aTimeout(50);

        const native = el.shadowRoot.querySelector('.native-pagination');
        const label = el.shadowRoot.querySelector('.page-size-label');

        expect(getComputedStyle(native).flexDirection).to.equal('column');
        expect(getComputedStyle(label).display).to.not.equal('none');
    });

    it('should dispatch page-change event when page is changed', async function () {
        const el = await fixture('<wje-pagination page="1" total-items="100"></wje-pagination>');

        const listener = oneEvent(el, 'wje-pagination:page-change');
        const nextButton = el.shadowRoot.querySelector('wje-button[title="wj.pagination.next"]');

        if (nextButton) {
            nextButton.click();
        } else {
            throw new Error('Next button not found');
        }

        const event = await listener;

        expect(event.detail.page).to.equal(2);
    });
});
