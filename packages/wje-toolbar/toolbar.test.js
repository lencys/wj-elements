import { expect, fixture, html } from '@open-wc/testing';
import sinon from 'sinon';

class TestResizeObserver {
    observe() {}
    disconnect() {}
}

window.ResizeObserver = TestResizeObserver;

import '../../dist/wje-element.js';
import '../../dist/wje-breadcrumb.js';
import '../../dist/wje-breadcrumbs.js';
import '../../dist/wje-button.js';
import '../../dist/wje-dropdown.js';
import '../../dist/wje-icon.js';
import '../../dist/wje-menu.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-toolbar.js';
import '../../dist/wje-toolbar-action.js';

describe('<wje-toolbar>', () => {
    async function createToolbar(width) {
        const el = await fixture(html`
            <wje-toolbar>
                <wje-breadcrumbs slot="start" max-items="3" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb href="/home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
                    <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
                    <wje-breadcrumb href="/film">Film</wje-breadcrumb>
                    <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
                <wje-toolbar-action slot="end">
                    <wje-button>Create</wje-button>
                    <wje-button>Read</wje-button>
                    <wje-button>Update</wje-button>
                    <wje-button>Delete</wje-button>
                </wje-toolbar-action>
            </wje-toolbar>
        `);
        await el.updateComplete;

        el.native.getBoundingClientRect = () => ({ width });
        el.measureBreadcrumbs = async () => ({
            count: 5,
            fullWidth: 500,
            compactWidth: 200,
        });

        const action = el.querySelector('wje-toolbar-action');
        action.measureActionMetrics = () => ({
            count: 4,
            getWidthForCount: (count) => [48, 90, 120, 160, 200][count],
        });

        return el;
    }

    it('keeps full breadcrumbs and all actions when there is enough room', async () => {
        const el = await createToolbar(800);

        await el.updateResponsiveLayout();

        const breadcrumbs = el.querySelector('wje-breadcrumbs');
        const action = el.querySelector('wje-toolbar-action');

        expect(action.getAttribute('visible-items')).to.equal('4');
        expect(breadcrumbs.getAttribute('max-items')).to.equal('5');
    });

    it('compacts breadcrumbs and overflows only the actions that do not fit', async () => {
        const el = await createToolbar(350);

        await el.updateResponsiveLayout();

        const breadcrumbs = el.querySelector('wje-breadcrumbs');
        const action = el.querySelector('wje-toolbar-action');

        expect(action.getAttribute('visible-items')).to.equal('2');
        expect(breadcrumbs.getAttribute('max-items')).to.equal('3');
    });

    it('does not override breadcrumb max-items when breadcrumbs manage collapse via breakpoint', async () => {
        const el = await fixture(html`
            <wje-toolbar>
                <wje-breadcrumbs slot="start" breakpoint="md" max-items="3" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb href="/home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
                    <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
                    <wje-breadcrumb href="/film">Film</wje-breadcrumb>
                    <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
                <wje-toolbar-action slot="end" breakpoint="md">
                    <wje-button>Create</wje-button>
                    <wje-button>Read</wje-button>
                </wje-toolbar-action>
            </wje-toolbar>
        `);
        await el.updateComplete;

        el.native.getBoundingClientRect = () => ({ width: 350 });
        const breadcrumbs = el.querySelector('wje-breadcrumbs');

        await el.updateResponsiveLayout();

        expect(breadcrumbs.getAttribute('max-items')).to.equal('3');
    });

    it('does not measure or set visible-items when toolbar actions manage collapse via breakpoint', async () => {
        const el = await fixture(html`
            <wje-toolbar>
                <wje-breadcrumbs slot="start">
                    <wje-breadcrumb href="/home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
                    <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
                    <wje-breadcrumb href="/film">Film</wje-breadcrumb>
                    <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
                <wje-toolbar-action slot="end" breakpoint="lg" visible-items="2">
                    <wje-button>Create</wje-button>
                    <wje-button>Read</wje-button>
                    <wje-button>Update</wje-button>
                    <wje-button>Delete</wje-button>
                </wje-toolbar-action>
            </wje-toolbar>
        `);
        await el.updateComplete;

        el.native.getBoundingClientRect = () => ({ width: 350 });
        const action = el.querySelector('wje-toolbar-action');
        const measureActionMetricsSpy = sinon.spy(action, 'measureActionMetrics');

        await el.updateResponsiveLayout();

        expect(measureActionMetricsSpy.called).to.equal(false);
        expect(action.hasAttribute('visible-items')).to.equal(false);
    });

    it('does not override breadcrumb max-items when toolbar actions contain an existing dropdown', async () => {
        const el = await fixture(html`
            <wje-toolbar>
                <wje-breadcrumbs slot="start" max-items="2" items-before-collapse="1" collapsed-variant="dropdown">
                    <wje-breadcrumb href="/home"><wje-icon slot="start" name="home"></wje-icon></wje-breadcrumb>
                    <wje-breadcrumb href="/photography">Photography</wje-breadcrumb>
                    <wje-breadcrumb href="/cameras">Cameras</wje-breadcrumb>
                    <wje-breadcrumb href="/film">Film</wje-breadcrumb>
                    <wje-breadcrumb href="/35mm">35 mm</wje-breadcrumb>
                </wje-breadcrumbs>
                <wje-toolbar-action slot="end">
                    <wje-button>Create</wje-button>
                    <wje-button>Read</wje-button>
                    <wje-button>Update</wje-button>
                    <wje-button>Delete</wje-button>
                    <wje-dropdown placement="bottom-end">
                        <wje-button slot="trigger">More</wje-button>
                        <wje-menu variant="context">
                            <wje-menu-item>Menu item 1</wje-menu-item>
                        </wje-menu>
                    </wje-dropdown>
                </wje-toolbar-action>
            </wje-toolbar>
        `);
        await el.updateComplete;

        el.native.getBoundingClientRect = () => ({ width: 350 });
        const breadcrumbs = el.querySelector('wje-breadcrumbs');

        await el.updateResponsiveLayout();

        expect(breadcrumbs.getAttribute('max-items')).to.equal('2');
    });

    it('does not reapply overflow when the visible action count stays unchanged', async () => {
        const el = await createToolbar(350);
        const action = el.querySelector('wje-toolbar-action');

        await el.updateResponsiveLayout();

        const applyOverflowSpy = sinon.spy(action, 'applyOverflow');

        await el.updateResponsiveLayout();

        expect(action.getAttribute('visible-items')).to.equal('2');
        expect(applyOverflowSpy.called).to.equal(false);
    });

    it('lays out both slots as flex rows so direct slotted content stays aligned', async () => {
        const el = await fixture(html`
            <wje-toolbar>
                <span slot="start">Overview</span>
                <wje-button slot="end">Search</wje-button>
                <wje-button slot="end">Profile</wje-button>
            </wje-toolbar>
        `);
        await el.updateComplete;

        const startSlot = el.shadowRoot.querySelector('slot[name="start"]');
        const endSlot = el.shadowRoot.querySelector('slot[name="end"]');
        const startStyle = getComputedStyle(startSlot);
        const endStyle = getComputedStyle(endSlot);

        expect(startStyle.display).to.equal('flex');
        expect(startStyle.alignItems).to.equal('center');
        expect(startStyle.flexGrow).to.equal('1');
        expect(startStyle.flexShrink).to.equal('1');
        expect(startStyle.minWidth).to.equal('0px');

        expect(endStyle.display).to.equal('flex');
        expect(endStyle.alignItems).to.equal('center');
        expect(endStyle.flexGrow).to.equal('0');
        expect(endStyle.flexShrink).to.equal('0');
        // Chromium serializes flex-end as flow-end in newer releases.
        expect(endStyle.justifyContent).to.be.oneOf(['flex-end', 'flow-end']);
    });
});
