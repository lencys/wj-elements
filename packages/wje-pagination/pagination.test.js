import { expect, fixture, aTimeout, oneEvent } from '@open-wc/testing';
import '../../dist/wje-pagination.js';
import { paginate } from './service/service.js';

describe('Pagination Component', () => {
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
