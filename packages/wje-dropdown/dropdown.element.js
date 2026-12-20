import { default as WJElement, event } from '../wje-element/element.js';
import Popup from '../wje-popup/popup.element.js';

/**
 * `Dropdown` is a custom element that displays a dropdown menu.
 * @summary This element represents a dropdown menu.
 * @documentation https://elements.webjet.sk/components/dropdown
 * @status stable
 * @augments {WJElement}
 * @csspart native - The native part of the dropdown.
 * @csspart popup-native - The exported native popup panel part.
 * @csspart backdrop - The exported mobile bottom sheet backdrop part.
 * @slot trigger - The slot for the trigger of the dropdown.
 * @slot - The default slot for the dropdown.
 * @property {boolean} stayOpen - Ponechá panel otvorený pri kliknutí mimo alebo na mobilné pozadie; explicitné zatvorenie zostáva funkčné.
 * @attribute {boolean} stay-open - Vypína zatváranie kliknutím mimo; predvolene je vypnutý.
 * @property {string} mobilePresentation - Enables a responsive presentation, currently "bottom-sheet".
 * @property {string} mobileBreakPoint - Viewport width where the mobile presentation becomes active. Defaults to "768".
 * @attribute {string} mobile-presentation - Enables a responsive presentation, currently "bottom-sheet".
 * @attribute {string} mobile-break-point - Viewport width where the mobile presentation becomes active. Defaults to "768".
 * // @fires wje-dropdown:open - Event fired when the dropdown is opened.
 * // @fires wje-dropdown:close - Event fired when the dropdown is closed.
 * @cssproperty [--wje-popup-backdrop-background=var(--wje-backdrop)] - Backdrop background used by mobile bottom sheet dropdowns.
 * @cssproperty [--wje-popup-backdrop-opacity=1] - Backdrop opacity used by mobile bottom sheet dropdowns.
 * @cssproperty [--wje-popup-mobile-background=var(--wje-select-options-background-color)] - Background of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-border-radius=var(--wje-border-radius-large) var(--wje-border-radius-large) 0 0] - Border radius of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-box-shadow=0 -8px 32px rgba(0, 0, 0, 0.16)] - Shadow of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-max-height=90vh] - Maximum height of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-transition-duration=250ms] - Transition duration for the mobile bottom sheet and backdrop.
 * @cssproperty [--wje-popup-mobile-transition-easing=ease] - Transition easing for the mobile bottom sheet and backdrop.
 * @tag wje-dropdown
 */
export default class Dropdown extends WJElement {
    static _instanceId = 0;
    /**
     * Creates an instance of Dropdown.
     * @class
     */
    constructor() {
        super();
        this._instanceId = ++Dropdown._instanceId;
    }

    /**
     * The placement of the dropdown.
     * @type {{"wje-popup": Popup}}
     */
    dependencies = {
        'wje-popup': Popup,
    };

    /**
     * Sets or removes the 'portaled' attribute on the element.
     * When the value is truthy, the attribute 'portaled' is added to the element.
     * When the value is falsy, the attribute 'portaled' is removed from the element.
     * @param {boolean} value Determines whether to add or remove the 'portaled' attribute.
     */
    set portaled(value) {
        if (value) {
            this.setAttribute('portaled', value);
        } else {
            this.removeAttribute('portaled');
        }
    }

    /**
     * Getter method for the `portaled` property.
     * Checks if the `portaled` attribute is present on the element.
     * @returns {boolean} Returns `true` if the `portaled` attribute exists, otherwise `false`.
     */
    get portaled() {
        return this.getAttribute('portaled') || '';
    }

    /**
     * Checks whether the element has the 'portaled' attribute.
     * @returns {boolean} True if the element has the 'portaled' attribute, otherwise false.
     */
    get isPortaled() {
        return this.hasAttribute('portaled');
    }

    /**
     * Sets the placement of the dropdown.
     * @param value
     */
    set trigger(value) {
        this.setAttribute('trigger', value);
    }

    /**
     * Gets the placement of the dropdown.
     * @returns {string|string}
     */
    get trigger() {
        return this.getAttribute('trigger') || 'click';
    }

    /**
     * Zapne alebo vypne blokovanie zatvorenia kliknutím mimo panelu.
     * @param {boolean} value Či má panel zostať otvorený pri kliknutí mimo.
     */
    set stayOpen(value) {
        this.toggleAttribute('stay-open', Boolean(value));
    }

    /**
     * Určuje, či panel ignoruje kliknutia mimo vrátane mobilného pozadia.
     * @returns {boolean} True, ak je blokovanie zapnuté.
     */
    get stayOpen() {
        return this.hasAttribute('stay-open');
    }

    set mobilePresentation(value) {
        if (value) {
            this.setAttribute('mobile-presentation', value);
        } else {
            this.removeAttribute('mobile-presentation');
        }
    }

    get mobilePresentation() {
        return this.getAttribute('mobile-presentation');
    }

    set mobileBreakPoint(value) {
        if (value) {
            this.setAttribute('mobile-break-point', value);
        } else {
            this.removeAttribute('mobile-break-point');
        }
    }

    get mobileBreakPoint() {
        return this.getAttribute('mobile-break-point') || '768';
    }

    /**
     * Sets the placement of the dropdown.
     * @type {string}
     */
    className = 'Dropdown';

    /**
     * Getter for the CSS stylesheet.
     * @returns {string[]}
     */
    static get observedAttributes() {
        return ['active', 'mobile-presentation', 'mobile-break-point', 'stay-open'];
    }

    /**
     * Prenesie zmenu zatvárania do existujúceho popupu bez prekreslenia otvoreného obsahu.
     * Ostatné atribúty spracuje štandardný lifecycle komponentu.
     * @param {string} name Názov zmeneného atribútu.
     * @param {string|null} oldValue Pôvodná hodnota.
     * @param {string|null} newValue Nová hodnota.
     */
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'stay-open') {
            this.popup?.toggleAttribute(name, this.stayOpen);
            return;
        }
        super.attributeChangedCallback?.(name, oldValue, newValue);
    }

    /**
     * Callback function to handle other dropdowns being opened. Close the dropdown if it is not the target and collapse is enabled.
     * @param {Event} e The event object.
     */
    otherDropdownOpennedCallback = (e) => {
        if (e.detail.detail.target !== this) {
            this.classList.remove('active');
            this.popup.hide();
        }
    };

    /**
     * Sets up the attributes for the dropdown.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
    }

    /**
     * Removes the popup element.
     */
    beforeDraw() {
        this.popup?.remove();
        this.popup = null;
    }

    /**
     * Draws the dropdown element and returns the created document fragment.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        this.classList.add('wje-placement', 'wje-' + this.placement || 'wje-start');

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('native-dropdown');

        let tooltip = document.createElement('wje-tooltip');
        tooltip.setAttribute('content', this.tooltip);

        let anchorSlot = document.createElement('slot');
        anchorSlot.setAttribute('name', 'trigger');
        anchorSlot.setAttribute('slot', 'anchor');

        let slot = document.createElement('slot');

        let popup = document.createElement('wje-popup');
        popup.setAttribute('placement', this.placement);
        popup.setAttribute('offset', this.offset);
        popup.toggleAttribute('stay-open', this.stayOpen);
        popup.setAttribute('part', 'popup');
        popup.setAttribute('exportparts', 'native:popup-native, backdrop:backdrop');

        if (this.mobilePresentation) {
            popup.setAttribute('mobile-presentation', this.mobilePresentation);
            popup.setAttribute('mobile-break-point', this.mobileBreakPoint);
        }

        if (this.isPortaled) popup.setAttribute('portal', this.portaled);

        popup.append(anchorSlot, slot);

        // if(this.trigger === "click")
        popup.setAttribute('manual', '');

        native.appendChild(popup);

        fragment.appendChild(native);

        this.popup = popup;
        this.anchorSlot = anchorSlot;

        return fragment;
    }

    /**
     * Adds event listeners for the mouseenter and mouseleave events.
     */
    afterDraw() {
        this.syncPopupOwner();
        this.syncOwnedContentOwner();

        event.addListener(this, 'wje-popup:hide', null, this.popupHideCallback);

        // Close when any actionable wje-menu-item inside the popup is clicked (works across Shadow DOM via composed path)
        event.addListener(this.popup, 'click', null, this.onMenuItemClick, { capture: true });

        if (this.trigger !== 'click') {
            event.addListener(this, 'mouseenter', null, this.onOpen);
            event.addListener(this, 'mouseleave', null, this.onClose);
        } else {
            event.addListener(this.anchorSlot, 'click', null, this.toggleCallback, { capture: true });
        }

        if (this.hasAttribute('collapsible')) {
            event.addListener(
                Array.from(this.querySelectorAll('wje-menu-item')),
                'click',
                'wje-menu-item:click',
                this.onClose
            );
        }

        this.onSlotChange = () => this.syncAria();
        this.anchorSlot.addEventListener('slotchange', this.onSlotChange);

        this.syncAria();
    }

    /**
     * Adds event listeners for the mouseenter and mouseleave events.
     */
    afterDisconnect() {
        event.removeListener(this, 'mouseenter', null, this.onOpen);
        event.removeListener(this, 'mouseleave', null, this.onClose);
        event.removeListener(this.anchorSlot, 'click', null, this.toggleCallback, { capture: true });
        event.removeListener(this, 'wje-popup:hide', null, this.popupHideCallback);
        event.removeListener(this.popup, 'click', null, this.onMenuItemClick, { capture: true });
        event.removeListener(document, 'wje-menu-item:click', null, this.#onMenuItemCustom, false);
        this.anchorSlot?.removeEventListener('slotchange', this.onSlotChange);
    }

    /**
     * Handles popup hide events and closes only the dropdown that owns the popup.
     * This prevents nested dropdowns from collapsing their parent dropdown when the
     * child popup is hidden.
     * @param {Event} e The popup hide event.
     */
    popupHideCallback = (e) => {
        if (this.classList.contains('active') && e.target === this) {
            this.toggleCallback(e);
        }
    };

    /**
     * Assigns the current dropdown instance as the owner of its popup layers.
     * Owner metadata is later used to resolve which dropdown should react to
     * delegated menu-item clicks, including portaled popup content.
     */
    syncPopupOwner() {
        if (!this.popup) return;

        this.popup.ownerDropdown = this;

        if (this.popup.native) {
            this.popup.native.ownerDropdown = this;
        }

        if (this.popup.floatingEl) {
            this.popup.floatingEl.ownerDropdown = this;
        }
    }

    /**
     * Recursively assigns owner metadata to the dropdown content subtree while
     * leaving nested dropdown roots untouched, so each nested dropdown can keep
     * its own ownership boundary.
     * @param {HTMLElement} [root] The subtree root whose children should inherit this dropdown owner. Defaults to the current dropdown.
     */
    syncOwnedContentOwner(root = this) {
        const children = Array.from(root.children || []);

        for (const child of children) {
            if (child.tagName === 'WJE-DROPDOWN' && child !== this) {
                continue;
            }

            child.ownerDropdown = this;
            this.syncOwnedContentOwner(child);
        }
    }

    /**
     * Resolves the dropdown that owns a clicked menu item. The lookup prefers
     * explicit owner metadata and falls back to DOM traversal so both regular
     * and portaled dropdown content can be scoped correctly.
     * @param {EventTarget[]} path The composed event path.
     * @param {HTMLElement} item The clicked menu item element.
     * @returns {HTMLElement|null} The owning dropdown element or null when it cannot be resolved.
     */
    getMenuItemOwner(path, item) {
        if (item?.ownerDropdown) return item.ownerDropdown;

        if (item?.closest) {
            const closestDropdown = item.closest('wje-dropdown');
            if (closestDropdown) return closestDropdown;
        }

        const ownerFromPath = path.find((node) => node?.ownerDropdown)?.ownerDropdown;
        if (ownerFromPath) return ownerFromPath;

        const dropdownFromPath = path.find((node) => node?.tagName === 'WJE-DROPDOWN');
        if (dropdownFromPath) return dropdownFromPath;

        return null;
    }

    /**
     * Handles delegated clicks from inside the popup and closes the dropdown when a leaf menu item is selected.
     * This works even when the menu is portaled, because we rely on the composed path.
     */
    onMenuItemClick = (e) => {
        // Find nearest wje-menu-item in the composed path
        const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
        const item = path.find((n) => n && n.tagName === 'WJE-MENU-ITEM');
        if (!item) return;

        const owner = this.getMenuItemOwner(path, item);
        if (owner && owner !== this) return;

        // Ignore disabled items
        if (item.hasAttribute('disabled') || item.getAttribute('aria-disabled') === 'true') return;

        // If this item contains a nested submenu (wje-menu), it's not a leaf -> don't close yet
        if (typeof item.querySelector === 'function' && item.querySelector('wje-menu')) return;

        // Leaf item selected -> close dropdown (which calls popup.hide(true) inside onClose)
        this.onClose();
    };

    /**
     * @summary Toggles the dropdown element between active and inactive states.
     * Calls the `onOpen` method if the element is currently inactive,
     * and calls the `onClose` method if the element is currently active.
     * @param {Event} e The event object.
     */
    toggleCallback = (e) => {
        if (this.classList.contains('active')) {
            e.stopPropagation();
            this.onClose();
        } else {
            e.stopPropagation();
            this.onOpen(e);
        }
    };

    /**
     * @summary Returns the content to be displayed before showing the dropdown.
     * @returns {any} The content to be displayed.
     */
    beforeShow() {
        return this.content;
    }

    /**
     * This method is called after the dropdown is shown.
     */
    afterShow() {
        // Do nothing
    }

    /**
     * Open the popup element.
     * @param {object} e
     */
    onOpen = (e) => {
        this.classList.add('active');
        this.syncAria();
        Promise.resolve(this.beforeShow(this))
            .then((res) => {
                if (!this.classList.contains('active')) {
                    throw new Error('beforeShow method returned false or not string');
                }

                this.popup.show(true); // Show tooltip
                this.syncPopupOwner();

                event.addListener(document, 'wje-menu-item:click', null, this.#onMenuItemCustom, false);

                event.dispatchCustomEvent(this, 'wje-dropdown:open', {
                    bubbles: true,
                    detail: { target: this },
                });

                Promise.resolve(this.afterShow(this));
            })
            .catch((error) => {
                // ak je nejaka chyba tak to len zatvorime
                this.classList.remove('active');
                this.popup.hide(true);
            });
    };

    beforeClose = () => {
        // Do nothing
    };

    afterClose = () => {
        // Do nothing
    };

    onClose = () => {
        this.classList.remove('active');
        this.syncAria();
        Promise.resolve(this.beforeClose(this))
            .then((res) => {
                if (this.classList.contains('active')) {
                    throw new Error('beforeShow method returned false or not string');
                }

                this.popup.hide(true); // Show tooltip

                event.removeListener(document, 'wje-menu-item:click', null, this.#onMenuItemCustom, false);

                event.dispatchCustomEvent(this, 'wje-dropdown:close', {
                    bubbles: true,
                    detail: { target: this },
                });

                Promise.resolve(this.afterClose(this));
            })
            .catch((error) => {
                this.classList.add('active');
                this.popup.show(true);
            });
    };

    /**
     * Syncs ARIA attributes for the trigger element.
     */
    syncAria() {
        const triggerEl = this.anchorSlot?.assignedElements?.({ flatten: true })?.[0];
        if (!triggerEl) return;

        const popupId = this.popup?.id || `wje-dropdown-popup-${this._instanceId}`;
        if (this.popup && !this.popup.id) this.popup.id = popupId;

        const hasMenu = !!this.querySelector('wje-menu');
        triggerEl.setAttribute('aria-haspopup', hasMenu ? 'menu' : 'dialog');
        triggerEl.setAttribute('aria-expanded', this.classList.contains('active') ? 'true' : 'false');
        triggerEl.setAttribute('aria-controls', popupId);
    }

    #onMenuItemCustom = (e) => {
        const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
        if (!this.popup || !this.popup.floatingEl || !path.includes(this.popup.floatingEl)) return;

        const item = path.find((n) => n && n.tagName === 'WJE-MENU-ITEM');
        if (!item) return;
        const owner = this.getMenuItemOwner(path, item);
        if (owner && owner !== this) return;
        if (item.hasAttribute('disabled') || item.getAttribute('aria-disabled') === 'true') return;
        if (item.hasAttribute('has-submenu')) return; // parent; nezatváraj

        // Zavri len tento dropdown. NEvolaj stopPropagation na custom evente,
        // aby fungovali aj tvoje app-level listenery (riadok 480).
        this.classList.remove('active');
        this.popup.hide(true);
    };
}
