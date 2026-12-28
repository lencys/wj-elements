import { default as WJElement } from '../wje-element/element.js';
import styles from './styles/styles.css?inline';

/**
 * `Menu` is a custom web component that represents a menu.
 * It extends from `WJElement`.
 * @summary This element represents a menu.
 * @documentation https://elements.webjet.sk/components/menu
 * @status stable
 * @augments {WJElement}
 * @attribute {boolean} active - Shows the menu without recreating focused items.
 * @attribute {string} variant - Menu layout. Use megamenu for horizontal navigation.
 * @csspart native - The native part of the menu.
 * @slot - The default slot for the menu.
 * @cssproperty [--wje-menu-background=var(--wje-background)] - Defines the background color of the menu. Accepts any valid CSS color value, such as `#ffffff`, `rgb(255, 255, 255)`, or CSS variables.
 * @cssproperty [--wje-menu-border-width=1px] - Specifies the width of the menu's border. Accepts any valid CSS length value (e.g., `px`, `em`, `%`).
 * @cssproperty [--wje-menu-border-style=solid] - Sets the style of the menu's border. Common values include `solid`, `dashed`, `dotted`, etc.
 * @cssproperty [--wje-menu-border-color=var(--wje-border-color)] - Defines the color of the menu's border. Accepts any valid CSS color value.
 * @cssproperty [--wje-menu-border-radius=var(--wje-border-radius-small)] - Determines the radius of the menu's corners, creating rounded edges. Accepts any valid CSS length value (e.g., `px`, `%`).
 * @cssproperty [--wje-menu-padding-top=.5rem] - Specifies the top padding inside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-padding-bottom=.5rem] - Specifies the bottom padding inside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-padding-inline=0] - Sets the horizontal (left and right) padding inside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-margin-top=0] - Defines the top margin outside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-margin-bottom=0] - Defines the bottom margin outside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-margin-inline=0] - Specifies the horizontal (left and right) margin outside the menu. Accepts any valid CSS length value.
 * @cssproperty [--wje-menu-collapse-width=65px] - Sets the width of the menu when it is collapsed. This property is typically used to define the reduced size of the menu in collapsed state. Accepts any valid CSS length value.
 * @tag wje-menu
 */
export default class Menu extends WJElement {
    /**
     * Creates an instance of Menu.
     * @class
     */
    constructor() {
        super();
    }

    className = 'Menu';

    /**
     * Returns the CSS styles for the component.
     * @static
     * @returns {CSSStyleSheet}
     */
    static get cssStyleSheet() {
        return styles;
    }

    /**
     * Returns the list of attributes to observe for changes.
     * @static
     * @returns {Array<string>}
     */
    static get observedAttributes() {
        return ['collapse'];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        this.setAriaState({
            role: 'menu',
            orientation: this.getAttribute('variant') === 'megamenu' ? 'horizontal' : 'vertical',
        });
    }

    /**
     * Draws the component for the menu.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        this.classList.remove('wje-menu-collapse');

        if (this.hasAttribute('collapse')) this.classList.add('wje-menu-collapse');

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('native-menu');

        let slot = document.createElement('slot');

        native.appendChild(slot);
        fragment.appendChild(native);

        return fragment;
    }

    /**
     * Refreshes the component after drawing.
     */
    afterDraw() {
        this.addEventListener('keydown', this.handleKeyDown);
        Array.from(this.children).forEach((child) => {
            if (child.tagName.includes('-')) child.refresh?.();
        });
    }

    /**
     * Returns enabled, visible items at this level only.
     * @returns {HTMLElement[]}
     */
    get menuItems() {
        return Array.from(this.children).filter(item =>
            item.matches('wje-menu-item, a[role="menuitem"]') && !item.matches('[disabled], [aria-disabled="true"], [hidden]') &&
            item.getClientRects().length > 0
        );
    }

    /**
     * Navigate one menu level and return focus to the trigger on dismissal.
     * @param {KeyboardEvent} e
     */
    handleKeyDown = (e) => {
        const item = e.target;
        if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || item.parentElement !== this) return;
        if (!['Enter', ' ', 'Home', 'End', 'Escape', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;

        const items = this.menuItems;
        const index = items.indexOf(item);
        if (index === -1) return;

        const horizontal = this.getAttribute('aria-orientation') === 'horizontal';
        const previous = horizontal ? 'ArrowLeft' : 'ArrowUp';
        const next = horizontal ? 'ArrowRight' : 'ArrowDown';
        const activate = e.key === 'Enter' || e.key === ' ';
        const submenu = item.querySelector(':scope > wje-menu[slot="submenu"]');
        const trigger = this.slot === 'submenu' ? this.parentElement?.closest('wje-menu-item') : null;
        let target;

        if (e.key === 'Home') {
            target = items[0];
        } else if (e.key === 'End') {
            target = items[items.length - 1];
        } else if (e.key === previous || e.key === next) {
            target = items[(index + (e.key === next ? 1 : -1) + items.length) % items.length];
        } else if (submenu && (activate || (horizontal ? ['ArrowDown', 'ArrowUp'].includes(e.key) : e.key === 'ArrowRight'))) {
            if (!submenu.hasAttribute('active')) {
                item.activateSubmenu();
                if (item.variant === 'CONTEXT') item.showSubmenu();
            }
            const children = submenu.menuItems;
            target = e.key === 'ArrowUp' ? children[children.length - 1] : children[0];
        } else if (e.key === 'Escape' || (!horizontal && e.key === 'ArrowLeft')) {
            target = submenu?.hasAttribute('active') ? item : trigger;
            if (!target) return;
            target.deactivateSubmenu();
            target.hideSubmenu();
        } else if (activate) {
            if (e.key === 'Enter' && e.composedPath()[0] instanceof HTMLAnchorElement) return;
            item.click();
        } else {
            return;
        }

        e.preventDefault();
        e.stopPropagation();
        target?.focus();
    };

    /**
     * Cleans up the component before disconnecting.
     */
    beforeDisconnect() {
        this.removeEventListener('keydown', this.handleKeyDown);
        this.context.replaceChildren();
    }
}
