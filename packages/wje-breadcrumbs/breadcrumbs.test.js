import '../../dist/wje-element.js';
import { fixture, expect, assert, html } from '@open-wc/testing';
import sinon from 'sinon';
import '../../dist/wje-breadcrumb.js';
import '../../dist/wje-breadcrumbs.js';

describe('<wje-breadcrumbs>', () => {
    let el, itemsBeforeCollapse, indicator;
    const originalInnerWidth = window.innerWidth;

    function setWindowWidth(width) {
        Object.defineProperty(window, 'innerWidth', {
            configurable: true,
            value: width,
        });
    }

    afterEach(() => {
        setWindowWidth(originalInnerWidth);
    });

    async function waitForBreadcrumbs(el) {
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        await Promise.all(
            Array.from(el.querySelectorAll('wje-breadcrumb'))
                .map((breadcrumb) => breadcrumb.updateComplete)
                .filter(Boolean)
        );
        await new Promise((resolve) => requestAnimationFrame(resolve));
    }

    describe('Standard <wje-breadcrumbs> list', () => {
        before(async () => {
            // Create a basic <wje-breadcrumbs> element with three breadcrumbs
            el = await fixture(html`
        <wje-breadcrumbs>
          <wje-breadcrumb>Home</wje-breadcrumb>
          <wje-breadcrumb>About</wje-breadcrumb>
          <wje-breadcrumb>Contact</wje-breadcrumb>
        </wje-breadcrumbs>
      `);
        });

        it('passes accessibility tests with color-contrast rule ignored', async () => {
            await assert.isAccessible(el, {
                rules: {
                    'color-contrast': { enabled: false }, // Ignore color contrast rule
                },
            });
        });

        it('sets navigation role on host and aria-current on last breadcrumb', async () => {
            const lastBreadcrumb = el.querySelector('wje-breadcrumb:last-child');
            await lastBreadcrumb.updateComplete;

            expect(el.getAttribute('role')).to.equal('navigation');
            expect(lastBreadcrumb.getAttribute('role')).to.equal('link');
            expect(lastBreadcrumb.getAttribute('aria-current')).to.equal('page');
        });

        it('checks if the last item has the "last" attribute', async () => {
            const lastBreadcrumb = el.querySelector('wje-breadcrumb:last-child');
            assert.isTrue(
                lastBreadcrumb.hasAttribute('last'),
                'The last breadcrumb item does not have the expected "last" attribute.'
            );
        });
    });

    describe('Special <wje-breadcrumbs> list with separator slot', () => {
        it('verifies the separator slot contains specified elements in the shadow DOM', async () => {
            const el = await fixture(`
        <wje-breadcrumb>
          <wje-breadcrumb-item>Home</wje-breadcrumb-item>
          <wje-breadcrumb-item><span slot="separator">/</span>About</wje-breadcrumb-item>
        </wje-breadcrumb>
      `);
            const separator = el.shadowRoot.querySelector('slot[name="separator"]');
            assert.exists(separator, 'The separator slot does not exist');
        });
    });

    describe('Special <wje-breadcrumbs> list with collapsing behavior', () => {
        beforeEach(async () => {
            el = await fixture(html`
        <wje-breadcrumbs max-items="4" items-before-collapse="2">
          <wje-breadcrumb>Home</wje-breadcrumb>
          <wje-breadcrumb>Electronics</wje-breadcrumb>
          <wje-breadcrumb>Photography</wje-breadcrumb>
          <wje-breadcrumb>Cameras</wje-breadcrumb>
          <wje-breadcrumb>Film</wje-breadcrumb>
          <wje-breadcrumb>35 mm</wje-breadcrumb>
          <wje-breadcrumb>A</wje-breadcrumb>
          <wje-breadcrumb>B</wje-breadcrumb>
          <wje-breadcrumb>C</wje-breadcrumb>
        </wje-breadcrumbs>
      `);
            // Wait until <wje-breadcrumbs> finishes rendering
            await el.updateComplete;

            itemsBeforeCollapse = +el.getAttribute('items-before-collapse');
            indicator = el.querySelectorAll('wje-breadcrumb')[itemsBeforeCollapse];

            // Wait until the indicator breadcrumb finishes rendering its shadow DOM
            await indicator.updateComplete;
        });

        it('checks if the item at index specified by items-before-collapse has the "show-collapsed-indicator" attribute', async () => {
            expect(indicator.hasAttribute('show-collapsed-indicator')).to.be.true;
        });

        it('checks if the item at the index specified by items-before-collapse contains a dropdown element in shadowRoot', async () => {
            // Ensure the indicator breadcrumb finished rendering
            await indicator.updateComplete;

            expect(indicator.shadowRoot, 'Expected indicator to have an open shadowRoot').to.exist;

            let button = indicator.shadowRoot.querySelector('button');
            expect(button).to.exist;
        });

        it('verifies items beyond items-before-collapse and before the last item have the "collapsed" attribute', async () => {
            el.querySelectorAll('wje-breadcrumb').forEach((breadcrumb, index) => {
                if (index > itemsBeforeCollapse && index < el.children.length - 1) {
                    expect(breadcrumb.hasAttribute('collapsed')).to.be.true;
                }
            });
        });
    });

    describe('Special <wje-breadcrumbs variant="dropdown"> list with collapsing behavior', () => {
        before(async () => {
            el = await fixture(html`
        <wje-breadcrumbs max-items="4" items-before-collapse="2" variant="dropdown">
          <wje-breadcrumb>Home</wje-breadcrumb>
          <wje-breadcrumb>Electronics</wje-breadcrumb>
          <wje-breadcrumb>Photography</wje-breadcrumb>
          <wje-breadcrumb>Cameras</wje-breadcrumb>
          <wje-breadcrumb>Film</wje-breadcrumb>
          <wje-breadcrumb>35 mm</wje-breadcrumb>
          <wje-breadcrumb>A</wje-breadcrumb>
          <wje-breadcrumb>B</wje-breadcrumb>
          <wje-breadcrumb>C</wje-breadcrumb>
        </wje-breadcrumbs>
      `);
            // Wait until <wje-breadcrumbs> finishes rendering
            await el.updateComplete;

            itemsBeforeCollapse = +el.getAttribute('items-before-collapse');
            indicator = el.querySelectorAll('wje-breadcrumb')[itemsBeforeCollapse];

            // Wait until the indicator breadcrumb finishes rendering its shadow DOM
            await indicator.updateComplete;
        });

        it('checks if the item at the index specified by items-before-collapse contains a dropdown element in shadowRoot', async () => {
            await indicator.updateComplete;
            let dropdown = indicator.shadowRoot.querySelector('wje-dropdown');
            expect(dropdown).to.exist;
        });

        it('registers the dropdown dependencies required by collapsed-variant="dropdown"', () => {
            ['wje-button', 'wje-dropdown', 'wje-icon', 'wje-menu', 'wje-menu-item', 'wje-popup', 'wje-tooltip'].forEach((name) => {
                expect(customElements.get(name), `${name} is not registered`).to.exist;
            });
        });

        it('updates the active indicator when collapsedVariant changes at runtime', async () => {
            const el = await fixture(html`
                <wje-breadcrumbs max-items="3" items-before-collapse="1">
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');

            expect(indicator.shadowRoot.querySelector('button[part="collapsed-indicator"]')).to.exist;

            el.collapsedVariant = 'dropdown';
            await el.updateComplete;
            await waitForBreadcrumbs(el);

            expect(el.getAttribute('collapsed-variant')).to.equal('dropdown');
            expect(indicator.shadowRoot.querySelector('wje-dropdown')).to.exist;
            expect(indicator.shadowRoot.querySelector('button[part="collapsed-indicator"]')).to.not.exist;
        });

        it('derives visible trailing items from max-items when items-after-collapse is not provided', async () => {
            const el = await fixture(html`
                <wje-breadcrumbs max-items="4" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await el.updateComplete;

            const breadcrumbs = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(breadcrumbs[1].hasAttribute('show-collapsed-indicator')).to.equal(true);
            expect(breadcrumbs[2].hasAttribute('collapsed')).to.equal(true);
            expect(breadcrumbs[3].hasAttribute('collapsed')).to.equal(false);
            expect(breadcrumbs[4].hasAttribute('collapsed')).to.equal(false);
        });
    });

    describe('Data-driven <wje-breadcrumbs> list', () => {
        it('renders breadcrumb items from the items property', async () => {
            const el = await fixture(html`<wje-breadcrumbs></wje-breadcrumbs>`);
            await el.updateComplete;

            const data = [
                { id: 'home', label: 'Home', href: '/', icon: 'home' },
                { id: 'documents', label: 'Documents', href: '/documents' },
                { id: 'invoice', label: 'Invoice', disabled: true, data: { folderId: 10 } },
            ];

            el.items = data;
            await waitForBreadcrumbs(el);

            const breadcrumbs = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(breadcrumbs).to.have.length(3);
            expect(breadcrumbs[0].getAttribute('href')).to.equal('/');
            expect(breadcrumbs[0].querySelector('wje-icon[slot="start"]').getAttribute('name')).to.equal('home');
            expect(breadcrumbs[1].textContent).to.equal('Documents');
            expect(breadcrumbs[2].hasAttribute('disabled')).to.equal(true);
            expect(breadcrumbs[2].__wjeBreadcrumbItem).to.equal(data[2]);
        });

        it('keeps the collapsed dropdown menu in sync with all data-driven collapsed items', async () => {
            const el = await fixture(html`
                <wje-breadcrumbs max-items="3" items-before-collapse="1" collapsed-variant="dropdown"></wje-breadcrumbs>
            `);
            await el.updateComplete;

            el.items = [
                { id: 'disk', label: '', href: '/disk', icon: 'cloud', disabled: true },
                { id: 'personal', label: 'Personal', href: '/personal' },
                { id: 'lon', label: 'LON', href: '/personal/lon' },
                { id: 'something', label: 'Something', href: '/personal/lon/something' },
                { id: 'more', label: 'More', href: '/personal/lon/something/more' },
                { id: 'current', label: 'Current', href: '/personal/lon/something/more/current' },
            ];
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const menuItems = Array.from(indicator.shadowRoot.querySelectorAll('wje-menu-item'));
            const collapsedLabels = el.getBreadcrumbsCollapsed().map((breadcrumb) => breadcrumb.textContent.trim());
            const menuLabels = menuItems.map((item) => item.textContent.trim());

            expect(collapsedLabels).to.deep.equal(['Personal', 'LON', 'Something', 'More']);
            expect(menuLabels).to.deep.equal(collapsedLabels);
        });

        it('uses explicit titles for icon-only data-driven collapsed menu items', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="dropdown"></wje-breadcrumbs>
            `);
            await el.updateComplete;

            el.items = [
                {
                    id: 'disk',
                    label: '',
                    title: 'Disk',
                    href: '/private/file/USER/4f4026bb-8016-4fbe-9462-75aac86fa5c3',
                    icon: 'cloud',
                },
                { id: 'personal', label: 'Personal', href: '/private/file/USER' },
            ];
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const menuItem = indicator.shadowRoot.querySelector('wje-menu-item');
            const iconOnlyBreadcrumb = el.querySelector('wje-breadcrumb[data-wje-breadcrumbs-item="disk"]');

            expect(iconOnlyBreadcrumb.getAttribute('title')).to.equal('Disk');
            expect(menuItem.textContent.trim()).to.equal('Disk');
        });

        it('updates existing data-driven items without replacing unchanged elements', async () => {
            const el = await fixture(html`<wje-breadcrumbs></wje-breadcrumbs>`);
            await el.updateComplete;

            el.items = [
                { id: 'home', label: 'Home', href: '/' },
                { id: 'documents', label: 'Documents', href: '/documents' },
                { id: 'invoice', label: 'Invoice', href: '/documents/invoice' },
            ];
            await waitForBreadcrumbs(el);

            const initial = Array.from(el.querySelectorAll('wje-breadcrumb'));
            const refreshSpy = sinon.spy(el, 'refresh');

            el.items = [
                { id: 'home', label: 'Home', href: '/' },
                { id: 'documents', label: 'Shared Documents', href: '/shared-documents' },
                { id: 'archive', label: 'Archive', href: '/archive' },
            ];
            await waitForBreadcrumbs(el);

            const updated = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(refreshSpy.called).to.equal(false);
            expect(updated[0]).to.equal(initial[0]);
            expect(updated[1]).to.equal(initial[1]);
            expect(updated[1].textContent).to.equal('Shared Documents');
            expect(updated[1].getAttribute('href')).to.equal('/shared-documents');
            expect(updated[2]).to.not.equal(initial[2]);
            expect(initial[2].isConnected).to.equal(false);

            refreshSpy.restore();
        });

        it('moves keyed items instead of recreating them when order changes', async () => {
            const el = await fixture(html`<wje-breadcrumbs></wje-breadcrumbs>`);
            await el.updateComplete;

            el.items = [
                { id: 'home', label: 'Home' },
                { id: 'documents', label: 'Documents' },
                { id: 'invoice', label: 'Invoice' },
            ];
            await waitForBreadcrumbs(el);

            const [home, documents, invoice] = Array.from(el.querySelectorAll('wje-breadcrumb'));

            el.items = [
                { id: 'documents', label: 'Documents' },
                { id: 'home', label: 'Home' },
                { id: 'invoice', label: 'Invoice' },
            ];
            await waitForBreadcrumbs(el);

            const reordered = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(reordered[0]).to.equal(documents);
            expect(reordered[1]).to.equal(home);
            expect(reordered[2]).to.equal(invoice);
        });

        it('replaces only the item whose structure changes', async () => {
            const el = await fixture(html`<wje-breadcrumbs></wje-breadcrumbs>`);
            await el.updateComplete;

            el.items = [
                { id: 'home', label: 'Home', icon: 'home' },
                { id: 'documents', label: 'Documents' },
                { id: 'invoice', label: 'Invoice' },
            ];
            await waitForBreadcrumbs(el);

            const [home, documents, invoice] = Array.from(el.querySelectorAll('wje-breadcrumb'));

            el.items = [
                { id: 'home', label: 'Home', icon: 'home' },
                { id: 'documents', label: 'Documents', icon: 'folder' },
                { id: 'invoice', label: 'Invoice' },
            ];
            await waitForBreadcrumbs(el);

            const updated = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(updated[0]).to.equal(home);
            expect(updated[1]).to.not.equal(documents);
            expect(updated[1].querySelector('wje-icon[slot="start"]').getAttribute('name')).to.equal('folder');
            expect(updated[2]).to.equal(invoice);
        });

        it('dispatches item click detail for data-driven items', async () => {
            const el = await fixture(html`<wje-breadcrumbs></wje-breadcrumbs>`);
            await el.updateComplete;

            const data = [
                { id: 'home', label: 'Home', href: '/' },
                { id: 'documents', label: 'Documents', href: '/documents', data: { folderId: 7 } },
            ];
            const itemClickSpy = sinon.spy((e) => e.preventDefault());

            el.addEventListener('wje-breadcrumbs:item-click', itemClickSpy);
            el.items = data;
            await waitForBreadcrumbs(el);

            const breadcrumb = el.querySelectorAll('wje-breadcrumb')[1];
            breadcrumb.shadowRoot.querySelector('a').click();

            expect(itemClickSpy.calledOnce).to.equal(true);
            expect(itemClickSpy.firstCall.args[0].detail.item).to.equal(data[1]);
            expect(itemClickSpy.firstCall.args[0].detail.index).to.equal(1);
            expect(itemClickSpy.firstCall.args[0].detail.originalEvent).to.be.instanceOf(MouseEvent);
        });
    });

    describe('<wje-breadcrumb> link attributes', () => {
        it('uses css variables for host line height and native spacing', async () => {
            const breadcrumb = await fixture(html`
                <wje-breadcrumb
                    style="
                        --wje-breadcrumb-line-height: 24px;
                        --wje-breadcrumb-native-line-height: 18px;
                        --wje-breadcrumb-native-margin: 1px 2px 3px 4px;
                        --wje-breadcrumb-native-padding: 5px 6px 7px 8px;
                    "
                >
                    Home
                </wje-breadcrumb>
            `);
            await breadcrumb.updateComplete;

            const native = breadcrumb.shadowRoot.querySelector('a.native-breadcrumb');
            const hostStyle = getComputedStyle(breadcrumb);
            const nativeStyle = getComputedStyle(native);

            expect(hostStyle.lineHeight).to.equal('24px');
            expect(nativeStyle.lineHeight).to.equal('18px');
            expect(nativeStyle.marginTop).to.equal('1px');
            expect(nativeStyle.marginRight).to.equal('2px');
            expect(nativeStyle.marginBottom).to.equal('3px');
            expect(nativeStyle.marginLeft).to.equal('4px');
            expect(nativeStyle.paddingTop).to.equal('5px');
            expect(nativeStyle.paddingRight).to.equal('6px');
            expect(nativeStyle.paddingBottom).to.equal('7px');
            expect(nativeStyle.paddingLeft).to.equal('8px');
        });

        it('keeps legacy native spacing aliases working', async () => {
            const breadcrumb = await fixture(html`
                <wje-breadcrumb
                    style="
                        --wje-breadcrumb-margin: 2px 3px 4px 5px;
                        --wje-breadcrumb-padding: 6px 7px 8px 9px;
                    "
                >
                    Home
                </wje-breadcrumb>
            `);
            await breadcrumb.updateComplete;

            const native = breadcrumb.shadowRoot.querySelector('a.native-breadcrumb');
            const nativeStyle = getComputedStyle(native);

            expect(nativeStyle.marginTop).to.equal('2px');
            expect(nativeStyle.marginRight).to.equal('3px');
            expect(nativeStyle.marginBottom).to.equal('4px');
            expect(nativeStyle.marginLeft).to.equal('5px');
            expect(nativeStyle.paddingTop).to.equal('6px');
            expect(nativeStyle.paddingRight).to.equal('7px');
            expect(nativeStyle.paddingBottom).to.equal('8px');
            expect(nativeStyle.paddingLeft).to.equal('9px');
        });

        it('syncs host href and disabled state to the internal anchor', async () => {
            const breadcrumb = await fixture(html`<wje-breadcrumb href="/home">Home</wje-breadcrumb>`);
            await breadcrumb.updateComplete;

            const native = breadcrumb.shadowRoot.querySelector('a.native-breadcrumb');

            expect(native.getAttribute('href')).to.equal('/home');

            breadcrumb.setAttribute('href', '/documents');
            expect(native.getAttribute('href')).to.equal('/documents');

            breadcrumb.setAttribute('disabled', '');
            expect(native.hasAttribute('href')).to.equal(false);
            expect(native.getAttribute('aria-disabled')).to.equal('true');
        });

        it('syncs host title and aria-label to the internal anchor', async () => {
            const breadcrumb = await fixture(html`
                <wje-breadcrumb href="/home" title="Home" aria-label="Home">
                    <wje-icon slot="start" name="home"></wje-icon>
                </wje-breadcrumb>
            `);
            await breadcrumb.updateComplete;

            const native = breadcrumb.shadowRoot.querySelector('a.native-breadcrumb');

            expect(native.getAttribute('title')).to.equal('Home');
            expect(native.getAttribute('aria-label')).to.equal('Home');

            breadcrumb.setAttribute('title', 'Homepage');
            breadcrumb.removeAttribute('aria-label');

            expect(native.getAttribute('title')).to.equal('Homepage');
            expect(native.hasAttribute('aria-label')).to.equal(false);
        });
    });

    describe('Special <wje-breadcrumbs> list with breakpoint-aware collapsing behavior', () => {
        it('does not collapse above the configured breakpoint', async () => {
            setWindowWidth(900);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" max-items="3" items-before-collapse="1">
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await el.updateComplete;

            expect(el.getBreadcrumbsCollapsed().length).to.equal(0);
            expect(el.querySelector('wje-breadcrumb[show-collapsed-indicator]')).to.not.exist;
        });

        it('collapses below the configured breakpoint and restores after resize', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" max-items="3" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await el.updateComplete;

            expect(el.getBreadcrumbsCollapsed().length).to.be.greaterThan(0);
            expect(el.querySelector('wje-breadcrumb[show-collapsed-indicator]')).to.exist;

            setWindowWidth(900);
            window.dispatchEvent(new Event('resize'));
            await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

            expect(el.getBreadcrumbsCollapsed().length).to.equal(0);
            expect(el.querySelector('wje-breadcrumb[show-collapsed-indicator]')).to.not.exist;
        });

        it('moves the whole trail into one menu below the breakpoint when configured', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs
                    breakpoint="md"
                    breakpoint-collapse="menu"
                    max-items="3"
                    items-before-collapse="1"
                    collapsed-variant="dropdown"
                >
                    <wje-breadcrumb href="/home" title="Home" aria-label="Home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const breadcrumbs = Array.from(el.querySelectorAll('wje-breadcrumb'));
            const indicator = breadcrumbs[0];
            const dropdown = indicator.shadowRoot.querySelector('wje-dropdown');
            const menuItems = dropdown.querySelectorAll('wje-menu-item');

            expect(indicator.hasAttribute('show-collapsed-indicator')).to.equal(true);
            expect(indicator.classList.contains('collapsed')).to.equal(false);
            expect(breadcrumbs.every((breadcrumb) => breadcrumb.hasAttribute('collapsed'))).to.equal(true);
            expect(breadcrumbs.slice(1).every((breadcrumb) => breadcrumb.classList.contains('collapsed'))).to.equal(true);
            expect(dropdown.getAttribute('placement')).to.equal('bottom-start');
            expect(indicator.shadowRoot.querySelector('wje-icon[name="menu"]')).to.exist;
            expect(indicator.shadowRoot.querySelector('[part="separator"]')).to.not.exist;
            expect(menuItems.length).to.equal(breadcrumbs.length);
            expect(menuItems[0].textContent.trim()).to.equal('Home');
            expect(menuItems[0].querySelector('wje-icon[slot="start"][name="home"]')).to.exist;
            expect(menuItems[4].textContent.trim()).to.equal('35 mm');

            setWindowWidth(900);
            window.dispatchEvent(new Event('resize'));
            await waitForBreadcrumbs(el);

            const resizedIndicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');

            expect(resizedIndicator).to.equal(breadcrumbs[1]);
            expect(resizedIndicator.shadowRoot.querySelector('wje-icon[name="dots"]')).to.exist;
            expect(el.getBreadcrumbsCollapsed().length).to.equal(3);
        });

        it('uses a custom breakpoint menu icon when no trigger slot is provided', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs
                    breakpoint="md"
                    breakpoint-collapse="menu"
                    breakpoint-collapse-icon="menu-2"
                    max-items="3"
                    items-before-collapse="1"
                    collapsed-variant="dropdown"
                >
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const dropdown = indicator.shadowRoot.querySelector('wje-dropdown');
            const trigger = dropdown.querySelector('[slot="trigger"]');

            expect(trigger.tagName.toLowerCase()).to.equal('wje-button');
            expect(trigger.querySelector('wje-icon[name="menu-2"]')).to.exist;
            expect(trigger.querySelector('wje-icon[name="menu"]')).to.not.exist;
        });

        it('uses a custom breakpoint menu trigger slot when provided', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs
                    breakpoint="md"
                    breakpoint-collapse="menu"
                    breakpoint-collapse-icon="menu-2"
                    max-items="3"
                    items-before-collapse="1"
                    collapsed-variant="dropdown"
                >
                    <wje-button slot="breakpoint-collapse-trigger" fill="outline">
                        <wje-icon name="list-tree"></wje-icon>
                    </wje-button>
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const dropdown = indicator.shadowRoot.querySelector('wje-dropdown');
            const trigger = dropdown.querySelector('[slot="trigger"]');

            expect(trigger.tagName.toLowerCase()).to.equal('wje-button');
            expect(trigger.getAttribute('fill')).to.equal('outline');
            expect(trigger.getAttribute('label')).to.equal('Show breadcrumb menu');
            expect(trigger.querySelector('wje-icon[name="list-tree"]')).to.exist;
            expect(trigger.querySelector('wje-icon[name="menu-2"]')).to.not.exist;
        });

        it('keeps regular item collapsing above the breakpoint when menu collapse is configured', async () => {
            setWindowWidth(900);

            const el = await fixture(html`
                <wje-breadcrumbs
                    breakpoint="md"
                    breakpoint-collapse="menu"
                    max-items="3"
                    items-before-collapse="1"
                    collapsed-variant="dropdown"
                >
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const breadcrumbs = Array.from(el.querySelectorAll('wje-breadcrumb'));
            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');

            expect(indicator).to.equal(breadcrumbs[1]);
            expect(indicator.shadowRoot.querySelector('wje-icon[name="dots"]')).to.exist;
            expect(indicator.shadowRoot.querySelector('wje-icon[name="menu"]')).to.not.exist;
            expect(indicator.shadowRoot.querySelector('[part="separator"]')).to.exist;
            expect(breadcrumbs[0].hasAttribute('collapsed')).to.equal(false);
            expect(breadcrumbs[1].hasAttribute('collapsed')).to.equal(true);
            expect(breadcrumbs[2].hasAttribute('collapsed')).to.equal(true);
            expect(breadcrumbs[3].hasAttribute('collapsed')).to.equal(true);
            expect(breadcrumbs[4].hasAttribute('collapsed')).to.equal(false);
        });

        it('hides the previous regular collapse indicator after switching to breakpoint menu collapse', async () => {
            setWindowWidth(900);

            const el = await fixture(html`
                <wje-breadcrumbs
                    breakpoint="md"
                    breakpoint-collapse="menu"
                    max-items="3"
                    items-before-collapse="1"
                    collapsed-variant="dropdown"
                >
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const breadcrumbs = Array.from(el.querySelectorAll('wje-breadcrumb'));

            expect(breadcrumbs[1].hasAttribute('show-collapsed-indicator')).to.equal(true);
            expect(breadcrumbs[1].classList.contains('collapsed')).to.equal(false);

            setWindowWidth(700);
            window.dispatchEvent(new Event('resize'));
            await waitForBreadcrumbs(el);

            expect(breadcrumbs[0].hasAttribute('show-collapsed-indicator')).to.equal(true);
            expect(breadcrumbs[0].classList.contains('collapsed')).to.equal(false);
            expect(breadcrumbs[0].shadowRoot.querySelector('[part="separator"]')).to.not.exist;
            expect(breadcrumbs[1].hasAttribute('show-collapsed-indicator')).to.equal(false);
            expect(breadcrumbs[1].classList.contains('collapsed')).to.equal(true);
        });

        it('does not recompute collapse repeatedly while staying below the same breakpoint', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" max-items="3" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb>Home</wje-breadcrumb>
                    <wje-breadcrumb>Photography</wje-breadcrumb>
                    <wje-breadcrumb>Cameras</wje-breadcrumb>
                    <wje-breadcrumb>Film</wje-breadcrumb>
                    <wje-breadcrumb>35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await el.updateComplete;

            const updateCollapseSpy = sinon.spy(el, 'updateCollapse');

            setWindowWidth(640);
            window.dispatchEvent(new Event('resize'));
            await new Promise((resolve) => requestAnimationFrame(resolve));

            expect(updateCollapseSpy.called).to.equal(false);

            setWindowWidth(900);
            window.dispatchEvent(new Event('resize'));
            await new Promise((resolve) => requestAnimationFrame(resolve));

            expect(updateCollapseSpy.calledOnce).to.equal(true);
        });

        it('keeps an empty mobile breadcrumb trail inert and labelled', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="back"></wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            expect(el.getBreadcrumbs()).to.have.length(0);
            expect(el.querySelector('wje-breadcrumb[show-collapsed-indicator]')).to.not.exist;
            expect(el.getAttribute('role')).to.equal('navigation');
            expect(el.getAttribute('aria-label')).to.equal('Breadcrumb');
        });

        it('renders the text mobile variant as the last breadcrumb only', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="text">
                    <wje-breadcrumb href="/home">Home</wje-breadcrumb>
                    <wje-breadcrumb href="/disk">Disk</wje-breadcrumb>
                    <wje-breadcrumb>Personal</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const title = indicator.shadowRoot.querySelector('.breadcrumb-mobile__title');

            expect(indicator.hasAttribute('mobile-collapsed-indicator')).to.equal(true);
            expect(title.textContent.trim()).to.equal('Personal');
            expect(title.tagName).to.equal('SPAN');
            expect(indicator.shadowRoot.querySelector('.breadcrumb-mobile__back')).to.not.exist;
        });

        it('renders one item in the back mobile variant without a parent action', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="back">
                    <wje-breadcrumb href="/personal">Personal</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');

            expect(indicator).to.exist;
            expect(indicator.shadowRoot.querySelector('.breadcrumb-mobile__back')).to.not.exist;
            expect(indicator.shadowRoot.querySelector('.breadcrumb-mobile__title').textContent.trim()).to.equal('Personal');
        });

        it('renders the back mobile variant and forwards the parent click to the original item', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="back"></wje-breadcrumbs>
            `);
            const data = [
                { id: 'disk', label: 'Disk', href: '/disk' },
                { id: 'personal', label: 'Personal', href: '/disk/personal' },
                { id: 'tests', label: 'TESTS' },
            ];
            const itemClickSpy = sinon.spy((e) => e.preventDefault());

            el.addEventListener('wje-breadcrumbs:item-click', itemClickSpy);
            el.items = data;
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const back = indicator.shadowRoot.querySelector('.breadcrumb-mobile__back');
            const title = indicator.shadowRoot.querySelector('.breadcrumb-mobile__title');

            expect(back.tagName).to.equal('BUTTON');
            expect(back.getAttribute('aria-label')).to.equal('Go to parent');
            expect(back.querySelector('wje-icon[name="arrow-left"]')).to.exist;
            expect(back.textContent.trim()).to.equal('Personal');
            expect(title.textContent.trim()).to.equal('TESTS');

            back.click();

            expect(itemClickSpy.calledOnce).to.equal(true);
            expect(itemClickSpy.firstCall.args[0].detail.item).to.equal(data[1]);
            expect(itemClickSpy.firstCall.args[0].detail.index).to.equal(1);
        });

        it('renders the parent-title mobile variant with non-actionable parent context', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="parent-title">
                    <wje-breadcrumb>Disk</wje-breadcrumb>
                    <wje-breadcrumb>Personal</wje-breadcrumb>
                    <wje-breadcrumb>TESTS</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const parent = indicator.shadowRoot.querySelector('.breadcrumb-mobile__parent');
            const title = indicator.shadowRoot.querySelector('.breadcrumb-mobile__title');

            expect(parent.tagName).to.equal('SPAN');
            expect(parent.textContent.trim()).to.equal('Personal');
            expect(title.textContent.trim()).to.equal('TESTS');
        });

        it('renders menu-title and sheet mobile variants using the full breadcrumb dropdown', async () => {
            for (const [variant, icon] of [['menu-title', 'dots'], ['sheet', 'chevron-down']]) {
                setWindowWidth(700);

                const el = await fixture(html`
                    <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="${variant}">
                        <wje-breadcrumb href="/disk">Disk</wje-breadcrumb>
                        <wje-breadcrumb href="/disk/personal">Personal</wje-breadcrumb>
                        <wje-breadcrumb>TESTS</wje-breadcrumb>
                    </wje-breadcrumbs>
                `);
                await waitForBreadcrumbs(el);

                const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
                const dropdown = indicator.shadowRoot.querySelector('wje-dropdown');
                const trigger = dropdown.querySelector('[slot="trigger"]');
                const menuItems = dropdown.querySelectorAll('wje-menu-item');

                expect(trigger.classList.contains('breadcrumb-mobile__menu')).to.equal(true);
                expect(trigger.querySelector(`wje-icon[name="${icon}"]`)).to.exist;
                expect(trigger.querySelector('.breadcrumb-mobile__title').textContent.trim()).to.equal('TESTS');
                expect(menuItems.length).to.equal(3);
                expect(menuItems[0].textContent.trim()).to.equal('Disk');
                expect(menuItems[1].textContent.trim()).to.equal('Personal');
                expect(menuItems[2].textContent.trim()).to.equal('TESTS');
            }
        });

        it('keeps mobile breadcrumb labels on one ellipsized line', async () => {
            setWindowWidth(700);

            const el = await fixture(html`
                <wje-breadcrumbs breakpoint="md" breakpoint-collapse="menu" collapsed-variant="text">
                    <wje-breadcrumb>Disk</wje-breadcrumb>
                    <wje-breadcrumb>Very long folder name that should not stretch a mobile toolbar forever</wje-breadcrumb>
                </wje-breadcrumbs>
            `);
            await waitForBreadcrumbs(el);

            const indicator = el.querySelector('wje-breadcrumb[show-collapsed-indicator]');
            const title = indicator.shadowRoot.querySelector('.breadcrumb-mobile__title');
            const label = title.querySelector('.breadcrumb-mobile__label');
            const titleStyle = getComputedStyle(title);
            const labelStyle = getComputedStyle(label);

            expect(titleStyle.overflow).to.equal('hidden');
            expect(titleStyle.whiteSpace).to.equal('nowrap');
            expect(labelStyle.textOverflow).to.equal('ellipsis');
            expect(labelStyle.whiteSpace).to.equal('nowrap');
        });
    });
});
