import { expect, fixture, html } from '@open-wc/testing';
import sinon from 'sinon';

import '../../dist/wje-element.js';
import '../../dist/wje-button.js';
import '../../dist/wje-dropdown.js';
import '../../dist/wje-divider.js';
import '../../dist/wje-icon.js';
import '../../dist/wje-menu.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-toolbar-action.js';

describe('<wje-toolbar-action>', () => {
    const originalInnerWidth = window.innerWidth;

    function setWindowWidth(width) {
        Object.defineProperty(window, 'innerWidth', {
            configurable: true,
            value: width,
        });
    }

    async function waitForOverflow() {
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    }

    afterEach(() => {
        setWindowWidth(originalInnerWidth);
    });

    it('moves overflowing actions into the more dropdown', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="2">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-button>Update</wje-button>
                <wje-button>Delete</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const buttons = el.querySelectorAll('wje-button');
        const dropdown = el.shadowRoot.querySelector('wje-dropdown.toolbar-action-more');
        const menuItems = dropdown.querySelectorAll('wje-menu-item');

        expect(buttons[0].hidden).to.equal(false);
        expect(buttons[1].hidden).to.equal(false);
        expect(buttons[2].hidden).to.equal(true);
        expect(buttons[3].hidden).to.equal(true);
        expect(buttons[2].style.display).to.equal('none');
        expect(buttons[3].style.display).to.equal('none');
        expect(dropdown.hidden).to.equal(false);
        expect(menuItems.length).to.equal(2);
    });

    it('restores actions when visible-items grows again', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="1">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-button>Update</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        el.setAttribute('visible-items', '3');
        await el.updateComplete;
        await waitForOverflow();

        expect(Array.from(el.querySelectorAll('wje-button')).every((button) => !button.hidden)).to.equal(true);
        expect(Array.from(el.querySelectorAll('wje-button')).every((button) => button.style.display === '')).to.equal(true);
        expect(el.shadowRoot.querySelector('wje-dropdown.toolbar-action-more').hidden).to.equal(true);
    });

    it('forwards overflow menu clicks to the original button', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="0">
                <wje-button>Create</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const button = el.querySelector('wje-button');
        const clickSpy = sinon.spy();
        button.addEventListener('click', clickSpy);

        const menuItem = el.shadowRoot.querySelector('wje-menu-item');
        menuItem.dispatchEvent(new CustomEvent('wje-menu-item:click', {
            bubbles: true,
            composed: true,
            cancelable: true,
        }));

        expect(clickSpy.calledOnce).to.equal(true);
    });

    it('uses a readable attribute label for icon-only actions in the overflow menu', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="0">
                <wje-button label="Delete">
                    <wje-icon slot="icon-only" name="trash"></wje-icon>
                </wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const menuItem = el.shadowRoot.querySelector('wje-menu-item');

        expect(menuItem.textContent.trim()).to.equal('Delete');
        expect(menuItem.getAttribute('aria-label')).to.equal('Delete');
        expect(menuItem.querySelector('wje-icon[name="trash"]').getAttribute('slot')).to.equal('start');
    });

    it('places unslotted button icons in the overflow menu start slot', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="0">
                <wje-button tooltip="Tiles">
                    <wje-icon name="grid-dots"></wje-icon>
                </wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const menuItem = el.shadowRoot.querySelector('wje-menu-item');

        expect(menuItem.textContent.trim()).to.equal('Tiles');
        expect(menuItem.querySelector('wje-icon[name="grid-dots"]').getAttribute('slot')).to.equal('start');
    });

    it('falls back to title, label, and data-label attributes for overflow menu labels', async () => {
        const el = await fixture(html`
            <wje-toolbar-action visible-items="0">
                <wje-button title="Archive"><wje-icon slot="icon-only" name="archive"></wje-icon></wje-button>
                <wje-button label="Duplicate"><wje-icon slot="icon-only" name="copy"></wje-icon></wje-button>
                <button data-toolbar-action data-label="Export"><wje-icon name="download"></wje-icon></button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const menuItems = Array.from(el.shadowRoot.querySelectorAll('wje-menu-item'));

        expect(menuItems.map((item) => item.textContent.trim())).to.deep.equal(['Archive', 'Duplicate', 'Export']);
    });

    it('collapses all actions into the more dropdown below the configured breakpoint', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-button>Update</wje-button>
                <wje-button>Delete</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const buttons = Array.from(el.querySelectorAll('wje-button'));
        const dropdown = el.shadowRoot.querySelector('wje-dropdown.toolbar-action-more');

        expect(buttons.every((button) => button.hidden)).to.equal(true);
        expect(dropdown.hidden).to.equal(false);
        expect(dropdown.querySelectorAll('wje-menu-item').length).to.equal(4);
    });

    it('restores all actions when the viewport grows above the breakpoint', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        setWindowWidth(900);
        window.dispatchEvent(new Event('resize'));
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        expect(Array.from(el.querySelectorAll('wje-button')).every((button) => !button.hidden)).to.equal(true);
        expect(el.shadowRoot.querySelector('wje-dropdown.toolbar-action-more').hidden).to.equal(true);
    });

    it('does not recompute overflow repeatedly while staying below the same breakpoint', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-button>Update</wje-button>
                <wje-button>Delete</wje-button>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const applyOverflowSpy = sinon.spy(el, 'applyOverflow');

        setWindowWidth(640);
        window.dispatchEvent(new Event('resize'));
        await new Promise((resolve) => requestAnimationFrame(resolve));

        expect(applyOverflowSpy.called).to.equal(false);

        setWindowWidth(900);
        window.dispatchEvent(new Event('resize'));
        await new Promise((resolve) => requestAnimationFrame(resolve));

        expect(applyOverflowSpy.calledOnce).to.equal(true);
    });

    it('appends overflow actions into an existing dropdown and separates them with a divider', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-dropdown>
                    <wje-button slot="trigger">More</wje-button>
                    <wje-menu>
                        <wje-menu-item>Existing action</wje-menu-item>
                    </wje-menu>
                </wje-dropdown>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const buttons = Array.from(el.querySelectorAll(':scope > wje-button'));
        const dropdown = el.querySelector('wje-dropdown');
        const menu = dropdown.querySelector('wje-menu');
        const items = menu.querySelectorAll('wje-menu-item');
        const divider = menu.querySelector('wje-divider');

        expect(buttons.every((button) => button.hidden)).to.equal(true);
        expect(items.length).to.equal(3);
        expect(items[0].textContent.trim()).to.equal('Existing action');
        expect(items[1].textContent.trim()).to.equal('Create');
        expect(items[2].textContent.trim()).to.equal('Read');
        expect(divider).to.exist;
        expect(el.shadowRoot.querySelector('wje-dropdown.toolbar-action-more').hidden).to.equal(true);
    });

    it('removes injected overflow items from an existing dropdown after restoring actions', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-dropdown>
                    <wje-button slot="trigger">More</wje-button>
                    <wje-menu>
                        <wje-menu-item>Existing action</wje-menu-item>
                    </wje-menu>
                </wje-dropdown>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        setWindowWidth(900);
        window.dispatchEvent(new Event('resize'));
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        const buttons = Array.from(el.querySelectorAll(':scope > wje-button'));
        const menu = el.querySelector('wje-dropdown wje-menu');

        expect(buttons.every((button) => !button.hidden)).to.equal(true);
        expect(menu.querySelectorAll('wje-menu-item').length).to.equal(1);
        expect(menu.querySelector('wje-divider')).to.not.exist;
    });

    it('retries overflow injection on first render when an existing dropdown menu is not ready yet', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <wje-button>Read</wje-button>
                <wje-dropdown>
                    <wje-button slot="trigger">More</wje-button>
                    <wje-menu>
                        <wje-menu-item>Existing action</wje-menu-item>
                    </wje-menu>
                </wje-dropdown>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const dropdown = el.querySelector('wje-dropdown');
        const originalMenu = dropdown.querySelector('wje-menu');
        originalMenu.remove();

        el.applyOverflow();

        const buttons = Array.from(el.querySelectorAll(':scope > wje-button'));
        expect(buttons.every((button) => !button.hidden)).to.equal(true);

        dropdown.append(originalMenu);
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        const menu = dropdown.querySelector('wje-menu');
        const items = menu.querySelectorAll('wje-menu-item');

        expect(buttons.every((button) => button.hidden)).to.equal(true);
        expect(items.length).to.equal(3);
        expect(items[1].textContent.trim()).to.equal('Create');
        expect(items[2].textContent.trim()).to.equal('Read');
    });

    it('includes non-button actions marked with data-toolbar-action in overflow handling', async () => {
        setWindowWidth(700);

        const el = await fixture(html`
            <wje-toolbar-action breakpoint="md">
                <wje-button>Create</wje-button>
                <a href="/read" data-toolbar-action>Read</a>
            </wje-toolbar-action>
        `);
        await el.updateComplete;
        await waitForOverflow();

        const customAction = el.querySelector('a[data-toolbar-action]');
        const menuItems = el.shadowRoot.querySelectorAll('wje-menu-item');

        expect(customAction.hidden).to.equal(true);
        expect(customAction.style.display).to.equal('none');
        expect(menuItems.length).to.equal(2);
        expect(menuItems[1].textContent.trim()).to.equal('Read');
    });
});
