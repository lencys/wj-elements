import '../../dist/wje-element.js';
import { expect, fixture, html } from '@open-wc/testing';
import '../../dist/wje-menu.js';
import '../../dist/wje-menu-item.js';
import '../../dist/wje-popup.js';
import { sendKeys, sendMouse } from '@web/test-runner-commands';

describe('<wje-menu>', () => {
  it('sets role menu on host', async () => {
    const el = await fixture(html`<wje-menu></wje-menu>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).to.equal('menu');
  });

  it('keeps the menu visible when its parent reveals it before the first connected render finishes', async () => {
    const host = await fixture(html`<div></div>`);
    const menu = document.createElement('wje-menu');
    menu.style.visibility = 'hidden';
    menu.setAttribute('collapse', '');
    await menu.updateComplete;

    // The parent schedules its layout before the menu is attached.
    requestAnimationFrame(() => { menu.style.visibility = 'visible'; });
    host.append(menu);
    await menu.updateComplete;
    expect(menu.style.visibility).to.equal('visible');
    expect(getComputedStyle(menu).visibility).to.equal('visible');
  });

  it('adds collapse class when collapse attribute is set', async () => {
    const el = await fixture(html`<wje-menu collapse></wje-menu>`);
    await el.updateComplete;
    expect(el.classList.contains('wje-menu-collapse')).to.equal(true);
  });

  it('removes collapse class when collapse attribute is not set', async () => {
    const el = await fixture(html`<wje-menu></wje-menu>`);
    await el.updateComplete;
    expect(el.classList.contains('wje-menu-collapse')).to.equal(false);
  });

  it('calls refresh on child custom elements after draw', async () => {
    const el = await fixture(html`<wje-menu></wje-menu>`);
    const child = document.createElement('x-test-child');
    child.refresh = () => {
      child.refreshed = true;
    };
    el.appendChild(child);
    await el.updateComplete;
    el.afterDraw();
    expect(child.refreshed).to.equal(true);
  });

  it('moves through enabled items, wraps and activates a link once per key', async () => {
    const menu = await fixture(html`
      <wje-menu active>
        <wje-menu-item>First</wje-menu-item>
        <wje-menu-item disabled>Disabled</wje-menu-item>
        <wje-menu-item hidden>Hidden</wje-menu-item>
        <wje-menu-item href="#last">Last</wje-menu-item>
      </wje-menu>
    `);
    const first = menu.firstElementChild;
    const last = menu.lastElementChild;
    await Promise.all([first.updateComplete, last.updateComplete]);
    let clicks = 0;
    last.addEventListener('click', e => {
      e.preventDefault();
      clicks++;
    });

    first.focus();
    await sendKeys({ press: 'ArrowDown' });
    expect(document.activeElement).to.equal(last);
    expect(last.shadowRoot.activeElement).to.equal(last.native);
    await sendKeys({ press: 'Enter' });
    await sendKeys({ press: 'Space' });
    expect(clicks).to.equal(2);
    await sendKeys({ press: 'ArrowDown' });
    expect(document.activeElement).to.equal(first);
    await sendKeys({ press: 'End' });
    expect(document.activeElement).to.equal(last);
    await sendKeys({ press: 'Home' });
    expect(document.activeElement).to.equal(first);
  });

  it('opens a manual submenu from a horizontal menu and restores focus on Escape', async () => {
    const menu = await fixture(html`
      <wje-menu active variant="megamenu">
        <wje-menu-item href="#home">Home</wje-menu-item>
        <wje-menu-item manual>
          Services
          <wje-menu slot="submenu" placement="bottom-start">
            <wje-menu-item href="#first">First</wje-menu-item>
            <wje-menu-item href="#last">Last</wje-menu-item>
          </wje-menu>
        </wje-menu-item>
      </wje-menu>
    `);
    const trigger = menu.lastElementChild;
    const submenu = trigger.querySelector('wje-menu');
    await Promise.all([trigger.updateComplete, submenu.updateComplete, menu.firstElementChild.updateComplete]);

    menu.firstElementChild.focus();
    await sendKeys({ press: 'ArrowRight' });
    expect(document.activeElement).to.equal(trigger);
    await sendKeys({ press: 'ArrowUp' });
    expect(trigger.getAttribute('aria-expanded')).to.equal('true');
    expect(document.activeElement).to.equal(submenu.lastElementChild);
    await sendKeys({ press: 'ArrowDown' });
    expect(document.activeElement).to.equal(submenu.firstElementChild);
    await sendKeys({ press: 'Escape' });
    expect(trigger.getAttribute('aria-expanded')).to.equal('false');
    expect(submenu.hasAttribute('active')).to.equal(false);
    expect(document.activeElement).to.equal(trigger);
    await sendKeys({ press: 'Enter' });
    expect(document.activeElement).to.equal(submenu.firstElementChild);
    await sendKeys({ press: 'ArrowLeft' });
    expect(document.activeElement).to.equal(trigger);
  });

  it('keeps one tab stop per link and closes a pointer-opened submenu with Escape', async () => {
    const menu = await fixture(html`
      <wje-menu active variant="megamenu">
        <wje-menu-item href="#home">Home</wje-menu-item>
        <wje-menu-item href="#disabled" disabled>Disabled</wje-menu-item>
        <wje-menu-item manual>
          Services
          <wje-menu slot="submenu"><wje-menu-item href="#service">Service</wje-menu-item></wje-menu>
        </wje-menu-item>
      </wje-menu>
    `);
    const trigger = menu.lastElementChild;
    await Promise.all([trigger.updateComplete, menu.firstElementChild.updateComplete]);
    menu.firstElementChild.focus();
    await sendKeys({ press: 'Tab' });
    expect(document.activeElement).to.equal(trigger);
    const { left, top, width, height } = trigger.getBoundingClientRect();
    await sendMouse({ type: 'click', position: [Math.round(left + width / 2), Math.round(top + height / 2)] });
    expect(trigger.getAttribute('aria-expanded')).to.equal('true');
    await sendKeys({ press: 'Escape' });
    expect(trigger.getAttribute('aria-expanded')).to.equal('false');
    expect(document.activeElement).to.equal(trigger);
  });

  it('supports existing actions and inline nav submenus without hijacking nested fields', async () => {
    const menu = await fixture(html`
      <wje-menu active>
        <wje-menu-item>Action</wje-menu-item>
        <wje-menu-item>
          Settings
          <wje-menu slot="submenu" variant="nav"><wje-menu-item>Profile</wje-menu-item></wje-menu>
        </wje-menu-item>
        <wje-menu-item><input aria-label="Search" /></wje-menu-item>
      </wje-menu>
    `);
    const [action, trigger, search] = menu.children;
    await Promise.all([action.updateComplete, trigger.updateComplete, search.updateComplete]);
    let clicks = 0;
    action.addEventListener('wje-menu-item:click', () => { clicks++; });
    action.focus();
    await sendKeys({ press: 'Enter' });
    await sendKeys({ press: 'Space' });
    expect(clicks).to.equal(2);
    await sendKeys({ press: 'ArrowDown' });
    await sendKeys({ press: 'ArrowRight' });
    expect(trigger.getAttribute('aria-expanded')).to.equal('true');
    expect(document.activeElement).to.equal(trigger.querySelector('wje-menu-item'));
    await sendKeys({ press: 'ArrowLeft' });
    expect(trigger.getAttribute('aria-expanded')).to.equal('false');
    expect(document.activeElement).to.equal(trigger);

    const field = search.querySelector('input');
    field.focus();
    await sendKeys({ press: 'Space' });
    await sendKeys({ press: 'ArrowDown' });
    expect(field.value).to.equal(' ');
    expect(document.activeElement).to.equal(field);
  });
});
