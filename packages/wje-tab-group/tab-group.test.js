import sinon from 'sinon';
import { expect, fixture, html, waitUntil } from '@open-wc/testing';
import '../../dist/wje-element.js';
import '../../dist/wje-button.js';
import '../../dist/wje-dropdown.js';
import '../../dist/wje-menu.js';
import '../../dist/wje-popup.js';
import '../../dist/wje-tab-group.js';
import '../../dist/wje-tab.js';
import '../../dist/wje-tab-panel.js';

const TabGroup = customElements.get('wje-tab-group');

describe('Tab group', () => {
    // Measure overflow deterministically in this suite. The trigger tests use the real layout.
    before(() => {
        sinon.stub(TabGroup.prototype, 'afterDraw').callsFake(() => {});
        sinon.stub(TabGroup.prototype, 'setActiveTab').callsFake(() => {});
        sinon.stub(TabGroup.prototype, 'removeActiveTab').callsFake(() => {});
    });

    // do NOT sinon.restore() in afterEach, or re\-stub in beforeEach instead
    after(() => {
        sinon.restore();
    });

    async function createGroup({ navWidth = 600 } = {}) {
        const el = await fixture(html`
            <wje-tab-group variant="top">
                <wje-tab panel="a" active>Tab A</wje-tab>
                <wje-tab panel="b">Tab B</wje-tab>
                <wje-tab panel="c">Tab C</wje-tab>
                <wje-tab panel="d">Tab D</wje-tab>
                <wje-tab-panel name="a">Panel A</wje-tab-panel>
                <wje-tab-panel name="b">Panel B</wje-tab-panel>
                <wje-tab-panel name="c">Panel C</wje-tab-panel>
                <wje-tab-panel name="d">Panel D</wje-tab-panel>
            </wje-tab-group>
        `);

        const nav = el.nav;

        sinon.stub(nav, 'getBoundingClientRect').returns({
            width: navWidth,
            right: navWidth,
        });

        el.querySelectorAll('wje-tab').forEach(tab => {
            sinon.stub(tab, 'getBoundingClientRect').returns({
                width: 150,
                right: 0,
            });
        });

        sinon.stub(el.moreDropdown, 'getBoundingClientRect').returns({
            width: 48,
            right: 48,
        });

        el.initTabMetrics();

        await new Promise(resolve => requestAnimationFrame(resolve));

        return el;
    }

    it('does not overflow when nav is wide enough', async () => {
        const el = await createGroup({ navWidth: 700 });

        el.checkOverflow();

        const moreTabs = el.querySelectorAll('wje-tab[slot="more"]');
        expect(moreTabs.length).to.equal(0);
        expect(el.moreDropdown.hidden).to.equal(true);
    });

    it('sets tablist role and orientation on host', async () => {
        const el = await fixture(html`
            <wje-tab-group variant="start">
                <wje-tab panel="a" active>Tab A</wje-tab>
                <wje-tab-panel name="a">Panel A</wje-tab-panel>
            </wje-tab-group>
        `);
        await el.updateComplete;

        expect(el.getAttribute('role')).to.equal('tablist');
        expect(el.getAttribute('aria-orientation')).to.equal('vertical');
        expect(el.shadowRoot.querySelector('slot[name="more-trigger"]')).to.equal(null);
    });

    it('moves overflowing tabs into more slot', async () => {
        const el = await createGroup({ navWidth: 400 });

        el.checkOverflow();

        const navTabs = el.querySelectorAll('wje-tab[slot="nav"]');
        const moreTabs = el.querySelectorAll('wje-tab[slot="more"]');

        expect(navTabs.length).to.be.greaterThan(0);
        expect(moreTabs.length).to.be.greaterThan(0);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('is stable when checkOverflow is called multiple times', async () => {
        const el = await createGroup({ navWidth: 400 });

        el.checkOverflow();
        const firstState = Array.from(el.querySelectorAll('wje-tab')).map(
          t => t.getAttribute('slot')
        );

        el.checkOverflow();
        el.checkOverflow();

        const secondState = Array.from(el.querySelectorAll('wje-tab')).map(
          t => t.getAttribute('slot')
        );

        expect(secondState).to.deep.equal(firstState);
    });

    it('recalculates overflow when available width changes', async () => {
        const el = await createGroup({ navWidth: 700 });

        el.checkOverflow();
        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(0);

        el.nav.getBoundingClientRect.returns({ width: 400, right: 400 });
        el._lastNavWidth = 700;

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.be.greaterThan(0);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('does not overflow when tabs exactly fit available width (edge case)', async () => {
        // 4 tabs × 150 = 600 → presne sa zmestia bez rezervovania "more" triggera
        const el = await createGroup({ navWidth: 600 });

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(0);
        expect(el.moreDropdown.hidden).to.equal(true);
    });

    it('does not reserve more trigger width when all tabs fit', async () => {
        const el = await createGroup({ navWidth: 620 });

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="nav"]').length).to.equal(4);
        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(0);
        expect(el.moreDropdown.hidden).to.equal(true);
    });

    it('shows more trigger as soon as total tab width exceeds nav width', async () => {
        const el = await createGroup({ navWidth: 599 });

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="nav"]').length).to.equal(3);
        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(1);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('keeps horizontal nav layout constraints without forcing host display mode', async () => {
        const wrapper = await fixture(html`
            <div style="width: 620px;">
                <wje-tab-group variant="top">
                    <wje-tab panel="a" active>Tab A</wje-tab>
                    <wje-tab-panel name="a">Panel A</wje-tab-panel>
                </wje-tab-group>
            </div>
        `);
        const el = wrapper.querySelector('wje-tab-group');
        await el.updateComplete;

        const header = el.context.querySelector('header');
        const nav = el.nav;

        expect(getComputedStyle(header).minWidth).to.equal('0px');
        expect(getComputedStyle(header).boxSizing).to.equal('border-box');
        expect(getComputedStyle(nav).minWidth).to.equal('0px');
        expect(getComputedStyle(nav).boxSizing).to.equal('border-box');
        expect(getComputedStyle(nav).overflowX).to.equal('hidden');
    });

    it('re-measures tab widths when content width changes', async () => {
        const el = await createGroup({ navWidth: 508 });
        const tabs = Array.from(el.querySelectorAll('wje-tab'));

        tabs.forEach((tab, index) => {
            tab.getBoundingClientRect.returns({
                width: index === 0 ? 220 : 120,
                right: 0,
            });
        });

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="nav"]').length).to.equal(3);
        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(1);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('uses measured more trigger width even after the dropdown becomes hidden', async () => {
        const el = await createGroup({ navWidth: 600 });
        const tabs = Array.from(el.querySelectorAll('wje-tab'));

        tabs.forEach(tab => {
            tab.getBoundingClientRect.returns({
                width: 120,
                right: 0,
            });
        });

        el.moreDropdown.getBoundingClientRect.returns({ width: 30, right: 30 });

        el.initTabMetrics();
        await new Promise(resolve => requestAnimationFrame(resolve));

        el.moreDropdown.getBoundingClientRect.returns({ width: 0, right: 0 });
        el.nav.getBoundingClientRect.returns({ width: 390, right: 390 });

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="nav"]').length).to.equal(3);
        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(1);
    });

    it('can measure the hidden more trigger without leaving it visible', async () => {
        const el = await createGroup({ navWidth: 600 });

        el.moreDropdown.getBoundingClientRect.callsFake(() => ({
            width: el.moreDropdown.hidden ? 0 : 30,
            right: 30,
        }));

        el._moreWidth = 0;
        el.moreDropdown.hidden = true;

        el.measureMoreWidth();

        expect(el._moreWidth).to.equal(30);
        expect(el.moreDropdown.hidden).to.equal(true);
    });

    it('never overflows when there is only one tab', async () => {
        const el = await createGroup({ navWidth: 50 });

        // odstráň ostatné taby
        el.querySelectorAll('wje-tab').forEach((tab, i) => {
            if (i > 0) tab.remove();
        });

        el.initTabMetrics();
        await new Promise(resolve => requestAnimationFrame(resolve));

        el.checkOverflow();

        expect(el.querySelectorAll('wje-tab[slot="more"]').length).to.equal(1);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('moves all tabs to more slot when space is extremely small', async () => {
        const el = await createGroup({ navWidth: 50 });

        el.checkOverflow();

        const navTabs = el.querySelectorAll('wje-tab[slot="nav"]');
        const moreTabs = el.querySelectorAll('wje-tab[slot="more"]');

        expect(navTabs.length).to.equal(0);
        expect(moreTabs.length).to.be.greaterThan(0);
        expect(el.moreDropdown.hidden).to.equal(false);
    });

    it('preserves tab order between nav and more slots', async () => {
        const el = await createGroup({ navWidth: 400 });

        el.checkOverflow();

        const allTabs = Array.from(el.querySelectorAll('wje-tab'));
        const panelsInDomOrder = allTabs.map(t => t.getAttribute('panel'));

        const navTabs = Array.from(el.querySelectorAll('wje-tab[slot="nav"]'));
        const moreTabs = Array.from(el.querySelectorAll('wje-tab[slot="more"]'));

        const panelsAfterSplit = [...navTabs, ...moreTabs].map(
            t => t.getAttribute('panel')
        );

        expect(panelsAfterSplit).to.deep.equal(panelsInDomOrder);
    });

    it('handles repeated initTabMetrics calls safely', async () => {
        const el = await createGroup({ navWidth: 400 });

        const firstMetrics = el._tabMetrics.slice();

        el.initTabMetrics();
        await new Promise(resolve => requestAnimationFrame(resolve));

        expect(el._tabMetrics.length).to.equal(firstMetrics.length);
    });

    it('syncs ARIA state and roving tabindex for tabs and panels', async () => {
        const el = await createGroup({ navWidth: 700 });

        const activeTab = el.querySelector('wje-tab[panel="a"]');
        activeTab.classList.add('active');

        el.syncAria();

        const inactiveTab = el.querySelector('wje-tab[panel="b"]');
        const activePanel = el.querySelector('wje-tab-panel[name="a"]');

        expect(activeTab.getAttribute('role')).to.equal('tab');
        expect(activeTab.getAttribute('aria-selected')).to.equal('true');
        expect(inactiveTab.getAttribute('aria-selected')).to.equal('false');
        expect(activeTab.getAttribute('aria-controls')).to.equal(activePanel.id);

        expect(activePanel.getAttribute('role')).to.equal('tabpanel');
        expect(activePanel.getAttribute('aria-labelledby')).to.equal(activeTab.id);

        const activeAnchor = activeTab.shadowRoot.querySelector('a');
        const inactiveAnchor = inactiveTab.shadowRoot.querySelector('a');
        expect(activeAnchor.getAttribute('tabindex')).to.equal('0');
        expect(inactiveAnchor.getAttribute('tabindex')).to.equal('-1');

        const activeAnchorCtx = activeTab.context.querySelector('a');
        const inactiveAnchorCtx = inactiveTab.context.querySelector('a');
        expect(activeAnchorCtx.getAttribute('tabindex')).to.equal('0');
        expect(inactiveAnchorCtx.getAttribute('tabindex')).to.equal('-1');
    });

    it('keeps roving tabindex even when tabs move to more slot', async () => {
        const el = await createGroup({ navWidth: 400 });

        const targetTab = el.querySelector('wje-tab[panel="d"]');
        targetTab.classList.add('active');

        el.checkOverflow();
        el.syncAria();

        expect(targetTab.getAttribute('slot')).to.equal('more');

        const targetAnchor = targetTab.shadowRoot.querySelector('a');
        expect(targetAnchor.getAttribute('tabindex')).to.equal('0');
    });

    it('sets aria-label on wje-tab from slotted text when not provided', async () => {
        const el = await fixture(html`<wje-tab panel="a">Alpha</wje-tab>`);
        await el.updateComplete;
        expect(el.getAttribute('aria-label')).to.equal('Alpha');
    });

    it('does not override explicit aria-label on wje-tab', async () => {
        const el = await fixture(html`<wje-tab panel="a" aria-label="Custom">Alpha</wje-tab>`);
        await el.updateComplete;
        expect(el.getAttribute('aria-label')).to.equal('Custom');
    });
});

describe('Tab group overflow trigger', () => {
    it('projects the custom label and icon into the existing button and restores dots when removed', async () => {
        const group = await fixture(html`
            <wje-tab-group variant="bottom" style="display:block; width:160px">
                <span slot="more-trigger">More <wje-icon name="settings" aria-hidden="true"></wje-icon></span>
                <wje-tab slot="nav" panel="home" style="flex:none; width:110px">Home</wje-tab>
                <wje-tab slot="nav" panel="settings" style="flex:none; width:110px">Settings</wje-tab>
                <wje-tab-panel name="home">Home panel</wje-tab-panel>
                <wje-tab-panel name="settings">Settings panel</wje-tab-panel>
            </wje-tab-group>
        `);
        await waitUntil(() => group.querySelector('wje-tab[slot="more"]'));
        const label = group.querySelector('[slot="more-trigger"]');
        const button = group.moreDropdown.querySelector('wje-button[slot="trigger"]');
        const slot = button.querySelector('slot[name="more-trigger"]');
        expect(slot.assignedElements()).to.deep.equal([label]);
        label.click();
        await waitUntil(() => button.getAttribute('aria-expanded') === 'true');
        group.setActiveTab('settings');
        expect(group.querySelector('wje-tab-panel[name="settings"]').classList.contains('active')).to.equal(true);
        expect(label.querySelector('wje-icon').classList.contains('active')).to.equal(false);
        group.setActiveTab('home');
        expect(group.querySelectorAll('wje-tab.active')).to.have.length(1);
        label.remove();
        expect(slot.assignedElements({ flatten: true })[0].getAttribute('name')).to.equal('dots');
    });

    it('measures a resized trigger and the available width without losing the selected tab', async () => {
        const group = await fixture(html`
            <wje-tab-group variant="top" style="display:block; width:390px">
                <span slot="more-trigger" style="display:inline-block; width:40px">More</span>
                <wje-tab slot="nav" panel="a" style="flex:none; width:100px">A</wje-tab>
                <wje-tab slot="nav" panel="b" style="flex:none; width:100px">B</wje-tab>
                <wje-tab slot="nav" panel="c" style="flex:none; width:100px">C</wje-tab>
                <wje-tab slot="nav" panel="d" style="flex:none; width:100px">D</wje-tab>
                <wje-tab-panel name="c">Panel C</wje-tab-panel>
            </wje-tab-group>
        `);
        await waitUntil(() => group.querySelectorAll('wje-tab[slot="more"]').length === 1);
        group.setActiveTab('c');
        const tab = group.querySelector('wje-tab[panel="c"]');
        const trigger = group.querySelector('[slot="more-trigger"]');
        trigger.style.width = '130px';
        await waitUntil(() => tab.slot === 'more');
        expect(group.moreDropdown.classList.contains('dropdown-active')).to.equal(true);
        expect(tab.getAttribute('aria-selected')).to.equal('true');
        group.style.width = '400px';
        await waitUntil(() => group.moreDropdown.hidden);
        expect(tab.slot).to.equal('nav');
        expect(tab.getAttribute('aria-selected')).to.equal('true');
        expect(group.querySelector('wje-tab-panel').classList.contains('active')).to.equal(true);
    });
});
