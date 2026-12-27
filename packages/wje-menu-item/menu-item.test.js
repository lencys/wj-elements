import '../../dist/wje-element.js';
import { expect, fixture, html, oneEvent } from '@open-wc/testing';
import '../../dist/wje-menu.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-popup.js';
import '../../dist/wje-tooltip.js';

describe('<wje-menu-item>', () => {
  it('sets role menuitem and aria-disabled when disabled', async () => {
    const el = await fixture(html`<wje-menu-item disabled>Item</wje-menu-item>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('menuitem');
    expect(el.getAttribute('aria-disabled')).to.equal('true');
  });

  it('does not set aria-haspopup or aria-expanded when no submenu', async () => {
    const el = await fixture(html`<wje-menu-item>Item</wje-menu-item>`);
    await el.updateComplete;
    el.syncAria();
    expect(el.getAttribute('aria-haspopup')).to.equal(null);
    expect(el.getAttribute('aria-expanded')).to.equal(null);
  });

  it('sets aria-haspopup and aria-expanded when submenu exists', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu">
          <wje-menu-item>Child</wje-menu-item>
        </wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    el.syncAria();
    expect(el.getAttribute('aria-haspopup')).to.equal('menu');
    expect(el.getAttribute('aria-expanded')).to.equal('false');

    el.showSubmenu();
    expect(el.getAttribute('aria-expanded')).to.equal('true');

    el.hideSubmenu();
    expect(el.getAttribute('aria-expanded')).to.equal('false');
  });

  it('adds expanded classes on showSubmenu and removes on hideSubmenu', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu"></wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    el.showSubmenu();
    expect(el.classList.contains('expanded-submenu')).to.equal(true);
    expect(el.native.classList.contains('expanded-submenu')).to.equal(true);
    el.hideSubmenu();
    expect(el.classList.contains('expanded-submenu')).to.equal(false);
    expect(el.native.classList.contains('expanded-submenu')).to.equal(false);
  });

  it('toggles active attribute on submenu via submenuToggle', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu"></wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    const submenu = el.submenu.assignedElements({ flatten: true })[0];
    el.submenuToggle({ target: el });
    expect(submenu.hasAttribute('active')).to.equal(true);
    el.submenuToggle({ target: el });
    expect(submenu.hasAttribute('active')).to.equal(false);
  });

  it('activates and deactivates submenu', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu"></wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    const submenu = el.submenu.assignedElements({ flatten: true })[0];
    el.activateSubmenu();
    expect(submenu.hasAttribute('active')).to.equal(true);
    el.deactivateSubmenu();
    expect(submenu.hasAttribute('active')).to.equal(false);
  });

  it('renders submenu in popup when context variant is used', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu" variant="context"></wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    expect(el.popup).to.exist;
  });

  it('dispatches wje-menu-item:click on leaf item click', async () => {
    const el = await fixture(html`<wje-menu-item>Item</wje-menu-item>`);
    await el.updateComplete;
    const evPromise = oneEvent(el, 'wje-menu-item:click');
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    await evPromise;
  });

  it('does not dispatch click event when disabled', async () => {
    const el = await fixture(html`<wje-menu-item disabled>Item</wje-menu-item>`);
    await el.updateComplete;
    let fired = false;
    el.addEventListener('wje-menu-item:click', () => {
      fired = true;
    });
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
    expect(fired).to.equal(false);
  });

  it('renders tooltip when in collapsed menu without submenu', async () => {
    const el = await fixture(html`
      <wje-menu collapse>
        <wje-menu-item>Item</wje-menu-item>
      </wje-menu>
    `);
    await el.updateComplete;
    const item = el.querySelector('wje-menu-item');
    await item.updateComplete;
    const tooltip = item.shadowRoot.querySelector('wje-tooltip');
    expect(tooltip).to.exist;
  });

  it('adds variant class based on context variant', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        Item
        <wje-menu slot="submenu" variant="context"></wje-menu>
      </wje-menu-item>
    `);
    await el.updateComplete;
    expect(el.classList.contains('wje-menu-variant-context')).to.equal(true);
  });

  it('applies active-class to target and ancestors on click', async () => {
    const el = await fixture(html`
      <wje-menu>
        <wje-menu-item active-class="active-item">
          Parent
          <wje-menu slot="submenu">
            <wje-menu-item active-class="active-item">Child</wje-menu-item>
          </wje-menu>
        </wje-menu-item>
      </wje-menu>
    `);
    await el.updateComplete;
    const child = el.querySelectorAll('wje-menu-item')[1];
    child.handleActiveClick({ target: child, composedPath: () => [] });
    expect(child.classList.contains('active-item')).to.equal(true);
    const parent = el.querySelectorAll('wje-menu-item')[0];
    expect(parent.classList.contains('active-item')).to.equal(true);
  });

  it('renders start and end slots in shadow', async () => {
    const el = await fixture(html`
      <wje-menu-item>
        <span slot="start">S</span>
        Item
        <span slot="end">E</span>
      </wje-menu-item>
    `);
    await el.updateComplete;
    const startSlot = el.shadowRoot.querySelector('slot[name="start"]');
    const endSlot = el.shadowRoot.querySelector('slot[name="end"]');
    expect(startSlot).to.exist;
    expect(endSlot).to.exist;
  });

  it('renders a native link with a single tab stop and reflects link metadata', async () => {
    const item = await fixture(html`
      <wje-menu-item href="#docs" target="_blank" rel="noopener">Documentation</wje-menu-item>
    `);
    await item.updateComplete;
    const link = item.shadowRoot.querySelector('a');
    expect(link.getAttribute('href')).to.equal('#docs');
    expect(link.target).to.equal('_blank');
    expect(link.rel).to.equal('noopener');
    expect(link.getAttribute('role')).to.equal('menuitem');
    expect(item.getAttribute('role')).to.equal('none');
    expect(item.hasAttribute('aria-disabled')).to.equal(false);
    item.setAttribute('aria-label', 'Open documentation');
    expect(link.getAttribute('aria-label')).to.equal('Open documentation');
    expect(item.hasAttribute('tabindex')).to.equal(false);
    item.focus();
    item.setAttribute('aria-current', 'page');
    expect(link.getAttribute('aria-current')).to.equal('page');
    expect(item.shadowRoot.activeElement).to.equal(link);
    item.removeAttribute('aria-current');
    expect(link.hasAttribute('aria-current')).to.equal(false);
  });

  it('keeps aria-current only on the interactive menu item through redraws', async () => {
    const menu = await fixture(html`
      <wje-menu active>
        <wje-menu-item href="#home" aria-current="page">Home</wje-menu-item>
        <wje-menu-item href="#help">Help</wje-menu-item>
      </wje-menu>
    `);
    await menu.updateComplete;
    const [home, help] = menu.children;
    await Promise.all([home.updateComplete, help.updateComplete]);
    expect(home.getAttribute('role')).to.equal('none');
    expect(home.hasAttribute('aria-current')).to.equal(false);
    expect(home.native.getAttribute('aria-current')).to.equal('page');
    expect(home.hasAttribute('data-current')).to.equal(true);
    expect(help.native.hasAttribute('aria-current')).to.equal(false);
    home.refresh();
    await home.updateComplete;
    expect(home.native.getAttribute('aria-current')).to.equal('page');
    expect(home.hasAttribute('aria-current')).to.equal(false);
    home.removeAttribute('aria-current');
    expect(home.native.hasAttribute('aria-current')).to.equal(false);
    expect(home.hasAttribute('data-current')).to.equal(false);
    help.focus();
    help.setAttribute('aria-current', 'location');
    expect(help.hasAttribute('aria-current')).to.equal(false);
    expect(help.native.getAttribute('aria-current')).to.equal('location');
    expect(help.shadowRoot.activeElement).to.equal(help.native);
  });

  it('moves current state between the link and a non-link item and clears it via the property', async () => {
    const item = await fixture(html`<wje-menu-item href="#docs">Docs</wje-menu-item>`);
    await item.updateComplete;
    item.ariaCurrent = 'page';
    expect(item.ariaCurrent).to.equal('page');
    expect(item.hasAttribute('aria-current')).to.equal(false);
    item.setAttribute('disabled', '');
    item.refresh();
    await item.updateComplete;
    expect(item.getAttribute('role')).to.equal('menuitem');
    expect(item.getAttribute('aria-current')).to.equal('page');
    expect(item.hasAttribute('data-current')).to.equal(false);
    item.removeAttribute('disabled');
    item.refresh();
    await item.updateComplete;
    expect(item.native.getAttribute('aria-current')).to.equal('page');
    expect(item.hasAttribute('aria-current')).to.equal(false);
    item.ariaCurrent = 'false';
    expect(item.hasAttribute('data-current')).to.equal(false);
    item.ariaCurrent = null;
    expect(item.ariaCurrent).to.equal(null);
    expect(item.native.hasAttribute('aria-current')).to.equal(false);
  });

  it('keeps disabled items, routes and submenu triggers out of native links', async () => {
    const group = await fixture(html`
      <div>
        <wje-menu-item disabled href="#blocked">Disabled</wje-menu-item>
        <wje-menu-item route href="#ignored">Route</wje-menu-item>
        <wje-menu-item href="#ignored">Trigger<wje-menu slot="submenu"></wje-menu></wje-menu-item>
      </div>
    `);
    for (const item of group.children) {
      await item.updateComplete;
      expect(item.shadowRoot.querySelector('a')).to.equal(null);
    }
    expect(group.firstElementChild.tabIndex).to.equal(-1);
  });

  it('rotates the submenu chevron only when configured', async () => {
    const item = await fixture(html`
      <wje-menu-item manual>Services<wje-menu slot="submenu"></wje-menu></wje-menu-item>
    `);
    await item.updateComplete;
    const icon = item.shadowRoot.querySelector('[part="submenu-icon"]');
    expect(getComputedStyle(icon).rotate).to.equal('none');
    item.style.setProperty('--wje-menu-item-submenu-rotation', '90deg');
    item.style.setProperty('--wje-menu-item-submenu-rotation-expanded', '-90deg');
    expect(getComputedStyle(icon).rotate).to.equal('90deg');
    item.click();
    expect(getComputedStyle(icon).rotate).to.equal('-90deg');
    item.click();
    expect(getComputedStyle(icon).rotate).to.equal('90deg');
  });

  it('prevents disabled clicks from activating custom events or delegated routes', async () => {
    const group = await fixture(html`
      <div>
        <wje-menu-item route disabled custom-event="open-tool">Tool</wje-menu-item>
      </div>
    `);
    const item = group.firstElementChild;
    await item.updateComplete;
    let fired = false;
    group.addEventListener('open-tool', () => { fired = true; });
    group.addEventListener('click', () => { fired = true; });
    item.native.click();
    expect(fired).to.equal(false);
  });
});
