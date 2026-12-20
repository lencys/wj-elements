import WJElement from '../../dist/wje-element.js';
import { aTimeout, expect, fixture, html, waitUntil } from '@open-wc/testing';
import { sendMouse } from '@web/test-runner-commands';
import '../../dist/wje-button.js';
import '../../dist/wje-dialog.js';
import '../../dist/wje-dropdown.js';
import '../../dist/wje-menu.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-popup.js';

customElements.define('test-dropdown-feed', class extends WJElement {
    setupAttributes() { this.isShadowRoot = 'open'; }

    draw() {
        const feed = document.createElement('div');
        feed.style.height = '500px';
        feed.innerHTML = '<button>Top</button>';
        return feed;
    }
});

describe('<wje-dropdown>', () => {
    const originalInnerWidth = window.innerWidth;

    function setWindowWidth(width) {
        Object.defineProperty(window, 'innerWidth', {
            configurable: true,
            value: width,
        });
    }

    afterEach(async () => {
        setWindowWidth(originalInnerWidth);
        document.querySelectorAll('[data-wje-popup-portal]').forEach((el) => el.remove());
    });

    for (const portaled of [false, true]) {
        it(`closes on outside click by default (portaled: ${portaled})`, async () => {
            const el = await fixture(html`
                <wje-dropdown ?portaled=${portaled}>
                    <wje-button slot="trigger">Open</wje-button>
                    <div>Content</div>
                </wje-dropdown>
            `);
            await el.updateComplete;
            el.onOpen();
            await waitUntil(() => el.popup?.hasAttribute('active'));

            document.body.click();
            await waitUntil(() => !el.popup.hasAttribute('active'));

            expect(el.classList.contains('active')).to.equal(false);
            expect(el.querySelector('[slot="trigger"]').getAttribute('aria-expanded')).to.equal('false');
        });

        it(`ignores outside clicks but still closes with X (portaled: ${portaled})`, async () => {
            const el = await fixture(html`
                <wje-dropdown ?portaled=${portaled} stay-open>
                    <wje-button slot="trigger">Open</wje-button>
                    <div><wje-button label="Close" id="close-button">×</wje-button></div>
                </wje-dropdown>
            `);
            await el.updateComplete;
            const close = el.querySelector('#close-button');
            close.addEventListener('wje-button:click', () => el.onClose());
            el.onOpen();
            await waitUntil(() => el.popup?.hasAttribute('active'));
            await close.updateComplete;
            let closes = 0;
            el.addEventListener('wje-dropdown:close', () => { closes += 1; });

            document.body.click();
            await aTimeout(20);

            expect(el.classList.contains('active')).to.equal(true);
            expect(el.popup.hasAttribute('active')).to.equal(true);
            expect(el.querySelector('[slot="trigger"]').getAttribute('aria-expanded')).to.equal('true');
            expect(closes).to.equal(0);

            close.shadowRoot.querySelector('button').click();
            await waitUntil(() => !el.popup.hasAttribute('active'));

            expect(el.classList.contains('active')).to.equal(false);
            expect(closes).to.equal(1);
        });

        it(`updates outside-click behavior while open without replacing the popup (portaled: ${portaled})`, async () => {
            const el = await fixture(html`
                <wje-dropdown ?portaled=${portaled}>
                    <wje-button slot="trigger">Open</wje-button>
                    <div>Content</div>
                </wje-dropdown>
            `);
            await el.updateComplete;
            el.onOpen();
            await waitUntil(() => el.popup?.hasAttribute('active'));
            const popup = el.popup;
            expect(el.stayOpen).to.equal(false);

            el.setAttribute('stay-open', '');
            document.body.click();
            await aTimeout(20);

            expect(el.stayOpen).to.equal(true);
            expect(popup.stayOpen).to.equal(true);
            expect(el.popup).to.equal(popup);
            expect(popup.hasAttribute('active')).to.equal(true);

            el.stayOpen = false;
            expect(el.hasAttribute('stay-open')).to.equal(false);
            expect(popup.stayOpen).to.equal(false);
            document.body.click();
            await waitUntil(() => !popup.hasAttribute('active'));
            expect(el.classList.contains('active')).to.equal(false);

            el.stayOpen = true;
            el.onOpen();
            await waitUntil(() => popup.hasAttribute('active'));
            document.body.click();
            expect(popup.hasAttribute('active')).to.equal(true);

            el.removeAttribute('stay-open');
            document.body.click();
            await waitUntil(() => !popup.hasAttribute('active'));
            expect(el.classList.contains('active')).to.equal(false);
        });
    }

    it('keeps a scrolled container in place when clicking it to close a portaled dropdown', async () => {
        const el = await fixture(html`
            <div>
                <div style="height: 100px; overflow: auto;">
                    <test-dropdown-feed style="display: block;"></test-dropdown-feed>
                </div>
                <wje-dropdown portaled>
                    <wje-button slot="trigger">Open</wje-button>
                    <div>Content</div>
                </wje-dropdown>
            </div>
        `);
        const scroller = el.firstElementChild;
        const feed = scroller.firstElementChild;
        const dropdown = el.querySelector('wje-dropdown');
        const trigger = dropdown.querySelector('wje-button');
        await Promise.all([dropdown.updateComplete, trigger.updateComplete, feed.updateComplete]);
        await dropdown.popup.updateComplete;
        trigger.focus();
        expect(trigger.shadowRoot.activeElement?.localName).to.equal('button');
        dropdown.onOpen();
        await waitUntil(() => dropdown.popup?.hasAttribute('active'));

        scroller.scrollTop = 300;
        const rect = scroller.getBoundingClientRect();
        const position = [Math.round(rect.left + rect.width / 2), Math.round(rect.top + rect.height / 2)];
        expect(document.elementFromPoint(...position)?.localName).to.equal(feed.localName);
        await sendMouse({ type: 'click', position });

        await waitUntil(() => !dropdown.popup.hasAttribute('active'));
        expect({ scrollTop: scroller.scrollTop, topButtonFocused: feed.shadowRoot.activeElement?.localName === 'button' })
            .to.deep.equal({ scrollTop: 300, topButtonFocused: false });
    });

    it('still closes through its trigger and menu items when outside clicks are blocked', async () => {
        const el = await fixture(html`
            <wje-dropdown stay-open>
                <wje-button slot="trigger">Open</wje-button>
                <wje-menu variant="context"><wje-menu-item>Item</wje-menu-item></wje-menu>
            </wje-dropdown>
        `);
        await el.updateComplete;
        const trigger = el.querySelector('[slot="trigger"]');
        await trigger.updateComplete;
        trigger.shadowRoot.querySelector('button').click();
        await waitUntil(() => el.popup?.hasAttribute('active'));
        trigger.shadowRoot.querySelector('button').click();
        await waitUntil(() => !el.popup.hasAttribute('active'));
        expect(el.classList.contains('active')).to.equal(false);

        el.onOpen();
        await waitUntil(() => el.popup.hasAttribute('active'));
        el.querySelector('wje-menu-item').click();
        await waitUntil(() => !el.popup.hasAttribute('active'));
        expect(el.classList.contains('active')).to.equal(false);
    });

    for (const preventClose of [false, true]) {
        it(`respects outside-click settings on the mobile backdrop (blocked: ${preventClose})`, async () => {
            setWindowWidth(375);
            const el = await fixture(html`
                <wje-dropdown
                    ?stay-open=${preventClose}
                    mobile-presentation="bottom-sheet"
                    mobile-break-point="768"
                    style="--wje-popup-mobile-transition-duration: 1ms;">
                    <wje-button slot="trigger">Open</wje-button>
                    <div><wje-button label="Close" id="close-button">×</wje-button></div>
                </wje-dropdown>
            `);
            await el.updateComplete;
            const close = el.querySelector('#close-button');
            close.addEventListener('wje-button:click', () => el.onClose());
            el.onOpen();
            await waitUntil(() => el.popup?.hasAttribute('active'));
            await close.updateComplete;
            const backdrop = document.querySelector('[data-wje-popup-portal]')?.shadowRoot.querySelector('[part="backdrop"]');
            expect(backdrop).to.exist;
            backdrop.click();
            await aTimeout(20);

            expect(el.classList.contains('active')).to.equal(preventClose);
            expect(el.popup.hasAttribute('active')).to.equal(preventClose);
            if (preventClose) {
                close.shadowRoot.querySelector('button').click();
                await waitUntil(() => !el.popup.hasAttribute('active'));
                expect(el.classList.contains('active')).to.equal(false);
            }
        });
    }

    it('supports outside-click control and explicit hide on a standalone popup', async () => {
        const popup = await fixture(html`
            <wje-popup stay-open>
                <button slot="anchor">Open</button>
                <div>Content</div>
            </wje-popup>
        `);
        await popup.updateComplete;
        popup.show();
        expect(popup.stayOpen).to.equal(true);
        document.body.click();
        expect(popup.hasAttribute('active')).to.equal(true);

        popup.hide();
        expect(popup.hasAttribute('active')).to.equal(false);
        popup.show();
        popup.stayOpen = false;
        expect(popup.hasAttribute('stay-open')).to.equal(false);
        document.body.click();
        expect(popup.hasAttribute('active')).to.equal(false);

        popup.stayOpen = true;
        expect(popup.hasAttribute('stay-open')).to.equal(true);
        popup.show();
        document.body.click();
        expect(popup.hasAttribute('active')).to.equal(true);
        popup.hide();
    });

    it('sets aria-haspopup="menu" when menu is present', async () => {
        const el = await fixture(html`
      <wje-dropdown>
        <wje-button slot="trigger">Open</wje-button>
        <wje-menu>
          <wje-menu-item>Item</wje-menu-item>
        </wje-menu>
      </wje-dropdown>
    `);
        await el.updateComplete;
        el.syncAria();
        const trigger = el.querySelector('[slot="trigger"]');
        expect(trigger.getAttribute('aria-haspopup')).to.equal('menu');
    });

    it('sets aria-haspopup="dialog" when no menu is present', async () => {
        const el = await fixture(html`
      <wje-dropdown>
        <wje-button slot="trigger">Open</wje-button>
        <div>Content</div>
      </wje-dropdown>
    `);
        await el.updateComplete;
        el.syncAria();
        const trigger = el.querySelector('[slot="trigger"]');
        expect(trigger.getAttribute('aria-haspopup')).to.equal('dialog');
    });

    it('sets aria-expanded and aria-controls on trigger', async () => {
        const el = await fixture(html`
      <wje-dropdown>
        <wje-button slot="trigger">Open</wje-button>
        <div>Content</div>
      </wje-dropdown>
    `);
        await el.updateComplete;
        el.classList.add('active');
        el.syncAria();
        const trigger = el.querySelector('[slot="trigger"]');
        const controls = trigger.getAttribute('aria-controls');
        expect(trigger.getAttribute('aria-expanded')).to.equal('true');
        expect(controls).to.match(/^wje-dropdown-popup-\d+$/);

        el.classList.remove('active');
        el.syncAria();
        expect(trigger.getAttribute('aria-expanded')).to.equal('false');
    });

    it('keeps the outer dropdown open when clicking a menu item in a dialog nested dropdown', async () => {
        const el = await fixture(html`
      <wje-dropdown id="outer-dropdown" placement="bottom-start" offset="5">
        <wje-button slot="trigger">Open outer dropdown</wje-button>
        <div>
          <wje-button id="open-dialog-button" dialog="nested-dropdown-dialog">Open dialog</wje-button>

          <wje-dialog trigger="nested-dropdown-dialog" headline="Nested dropdown dialog">
            <wje-dropdown id="inner-dropdown" placement="bottom-start" offset="5" collapsible>
              <wje-button slot="trigger">Open inner dropdown</wje-button>
              <wje-menu variant="context">
                <wje-menu-item id="inner-menu-item">Inner item</wje-menu-item>
              </wje-menu>
            </wje-dropdown>
          </wje-dialog>
        </div>
      </wje-dropdown>
    `);

        await el.updateComplete;

        const outerDropdown = el;
        const openDialogButton = el.querySelector('#open-dialog-button');
        const dialog = el.querySelector('wje-dialog');
        const innerDropdown = el.querySelector('#inner-dropdown');
        const innerMenuItem = el.querySelector('#inner-menu-item');

        outerDropdown.onOpen();
        await aTimeout(0);

        openDialogButton.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await aTimeout(0);

        innerDropdown.onOpen();
        await aTimeout(0);

        expect(outerDropdown.classList.contains('active')).to.equal(true);
        expect(dialog.dialog.open).to.equal(true);
        expect(innerDropdown.classList.contains('active')).to.equal(true);

        innerMenuItem.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
        await aTimeout(0);

        expect(innerDropdown.classList.contains('active')).to.equal(false);
        expect(outerDropdown.classList.contains('active')).to.equal(true);
    });

    it('passes the mobile bottom sheet configuration and exported parts to popup', async () => {
        setWindowWidth(375);

        const el = await fixture(html`
            <wje-dropdown
                mobile-presentation="bottom-sheet"
                mobile-break-point="768"
                style="--wje-popup-mobile-transition-duration: 1ms;">
                <wje-button slot="trigger">Open</wje-button>
                <div>Content</div>
            </wje-dropdown>
        `);

        await el.updateComplete;

        const popup = el.shadowRoot.querySelector('wje-popup');

        expect(popup.getAttribute('exportparts')).to.contain('backdrop');
        expect(popup.getAttribute('mobile-presentation')).to.equal('bottom-sheet');
        expect(popup.getAttribute('mobile-break-point')).to.equal('768');
    });

    it('switches an open dropdown to the mobile bottom sheet after viewport resize', async () => {
        setWindowWidth(1024);

        const el = await fixture(html`
            <wje-dropdown mobile-presentation="bottom-sheet" mobile-break-point="768">
                <wje-button slot="trigger">Open</wje-button>
                <div>Content</div>
            </wje-dropdown>
        `);

        await el.updateComplete;

        el.onOpen();
        await aTimeout(20);

        expect(document.querySelector('[data-wje-popup-portal]')).to.not.exist;

        setWindowWidth(375);
        window.dispatchEvent(new Event('resize'));
        await aTimeout(20);

        const portalHost = document.querySelector('[data-wje-popup-portal]');
        const native = portalHost?.shadowRoot?.querySelector('[part="native"]');
        const backdrop = portalHost?.shadowRoot?.querySelector('[part="backdrop"]');

        expect(el.classList.contains('active')).to.equal(true);
        expect(portalHost).to.exist;
        expect(native?.classList.contains('popup-mobile-sheet')).to.equal(true);
        expect(native?.classList.contains('popup-active')).to.equal(true);
        expect(backdrop?.classList.contains('popup-active')).to.equal(true);
    });

    it('stretches a menu to the full bottom sheet width after switching to mobile', async () => {
        setWindowWidth(1024);

        const el = await fixture(html`
            <wje-dropdown
                mobile-presentation="bottom-sheet"
                mobile-break-point="768"
                style="--wje-popup-mobile-transition-duration: 1ms;">
                <wje-button slot="trigger">Open</wje-button>
                <wje-menu variant="context">
                    <wje-menu-item>Item</wje-menu-item>
                    <wje-menu-item>Another item</wje-menu-item>
                </wje-menu>
            </wje-dropdown>
        `);

        await el.updateComplete;

        el.onOpen();
        await aTimeout(20);

        setWindowWidth(375);
        window.dispatchEvent(new Event('resize'));
        await aTimeout(20);

        const portalHost = document.querySelector('[data-wje-popup-portal]');
        const native = portalHost?.shadowRoot?.querySelector('[part="native"]');
        const menu = portalHost?.querySelector('wje-menu');

        expect(native).to.exist;
        expect(menu).to.exist;
        expect(menu.getBoundingClientRect().width).to.be.closeTo(native.getBoundingClientRect().width, 1);
    });
});
