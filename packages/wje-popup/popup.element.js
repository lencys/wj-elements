import { arrow, autoUpdate, computePosition, flip, offset, size } from '@floating-ui/dom';

import { default as WJElement, event } from '../wje-element/element.js';
import styles from './styles/styles.css?inline';

const POPUP_MOBILE_SHEET_TRANSITION_FALLBACK_MS = 250;

/**
 * `Popup` is a custom web component that represents a popup.
 * @summary This element represents a popup.
 * @documentation https://elements.webjet.sk/components/popup
 * @status stable
 * @augments {WJElement}
 * @csspart native - The native part of the popup.
 * @csspart backdrop - The backdrop used by mobile bottom sheet presentation.
 * @slot anchor - The slot for the anchor of the popup.
 * @slot arrow - The slot for the arrow of the popup.
 * @slot - The default slot for the popup.
 * @property {boolean} contentAwareSize - Allows a size popup to grow to its content instead of locking to the anchor width.
 * @property {boolean} stayOpen - Ponechá panel otvorený pri kliknutí mimo alebo na mobilné pozadie; explicitné zatvorenie zostáva funkčné.
 * @attribute {boolean} stay-open - Vypína zatváranie kliknutím mimo; predvolene je vypnutý.
 * @property {string} mobilePresentation - Enables a responsive presentation, currently "bottom-sheet".
 * @property {string} mobileBreakPoint - Viewport width where the mobile presentation becomes active. Defaults to "768".
 * @attribute {string} mobile-presentation - Enables a responsive presentation, currently "bottom-sheet".
 * @attribute {string} mobile-break-point - Viewport width where the mobile presentation becomes active. Defaults to "768".
 * // @fires wje-popup:reposition - Event fired when the popup is repositioned.
 * // @fires wje-popup:show - Event fired when the popup is shown.
 * // @fires wje-popup:hide - Event fired when the popup is hidden.
 * @cssproperty [--wje-popup-backdrop-background=var(--wje-backdrop)] - Backdrop background used by mobile bottom sheet popups.
 * @cssproperty [--wje-popup-backdrop-opacity=1] - Backdrop opacity used by mobile bottom sheet popups.
 * @cssproperty [--wje-popup-mobile-background=var(--wje-select-options-background-color)] - Background of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-border-radius=var(--wje-border-radius-large) var(--wje-border-radius-large) 0 0] - Border radius of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-box-shadow=0 -8px 32px rgba(0, 0, 0, 0.16)] - Shadow of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-max-height=90vh] - Maximum height of the mobile bottom sheet panel.
 * @cssproperty [--wje-popup-mobile-transition-duration=250ms] - Transition duration for the mobile bottom sheet and backdrop.
 * @cssproperty [--wje-popup-mobile-transition-easing=ease] - Transition easing for the mobile bottom sheet and backdrop.
 * @cssproperty [--wje-popup-loader-inset=0] - Inset used by the popup loader overlay.
 * @tag wje-popup
 */
export default class Popup extends WJElement {
    /**
     * Creates an instance of Popup.
     * @class
     */
    constructor() {
        super();
        this._manual = false;
        this._contentAwareSize = false;
        this._contentReadyHandler = () => this.markContentReady();
        this._bottomSheetRestoreTimeout = null;
    }

    set loader(value) {
        if (value) {
            this.setAttribute('loader', '');
            this._showLoader();
        } else {
            this.removeAttribute('loader');
            this._hideLoader();
        }
    }

    get loader() {
        return this.hasAttribute('loader');
    }

    set contentAwareSize(value) {
        this._contentAwareSize = Boolean(value);
    }

    get contentAwareSize() {
        return this._contentAwareSize === true;
    }

    /**
     * Sets the manual property of the popup.
     * @param {boolean} value The value to set.
     */
    set manual(value) {
        if (value) {
            this.setAttribute('manual', '');
        } else {
            this.removeAttribute('manual');
        }
    }

    /**
     * Gets the manual property of the popup.
     * @returns {boolean} The value of the manual property.
     */
    get manual() {
        return this.hasAttribute('manual');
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

    /**
     * Sets or removes the 'portal' attribute on the element based on the provided value.
     * If the value is truthy, the 'portal' attribute will be added.
     * If the value is falsy, the 'portal' attribute will be removed.
     * @param {boolean} value Determines whether the 'portal' attribute should be added or removed.
     */
    set portal(value) {
        if (value) this.setAttribute('portal', value);
        else this.removeAttribute('portal');
    }

    /**
     * Returns whether the 'portal' attribute is present on the element.
     * @returns {boolean} True if the 'portal' attribute exists, otherwise false.
     */
    get portal() {
        return this.hasAttribute('portal');
    }

    set mobilePresentation(value) {
        if (value) this.setAttribute('mobile-presentation', value);
        else this.removeAttribute('mobile-presentation');
    }

    get mobilePresentation() {
        return this.getAttribute('mobile-presentation');
    }

    set mobileBreakPoint(value) {
        if (value) this.setAttribute('mobile-break-point', value);
        else this.removeAttribute('mobile-break-point');
    }

    get mobileBreakPoint() {
        return this.getAttribute('mobile-break-point') || '768';
    }

    get floatingEl() {
        return this._floatingEl || this.native;
    }

    get backdropEl() {
        return this._portaled ? this._portalBackdrop : this.backdrop;
    }

    className = 'Popup';

    /**
     * Returns the CSS styles for the component.
     * @static
     * @returns {CSSStyleSheet} The CSS styles for the component.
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
        return [];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        this._hideFloatingLightDomContentBeforeRender();
    }

    _hideFloatingLightDomContentBeforeRender() {
        if (this._hiddenFloatingLightDomContent) return;

        const floatingChildren = Array.from(this.children).filter((el) => el.getAttribute('slot') !== 'anchor');
        if (floatingChildren.length === 0) return;

        this._hiddenFloatingLightDomContent = floatingChildren.map((el) => {
            const display = el.style.getPropertyValue('display');
            const priority = el.style.getPropertyPriority('display');

            el.style.setProperty('display', 'none');

            return { el, display, priority };
        });
    }

    _restoreFloatingLightDomContentAfterRender() {
        this._hiddenFloatingLightDomContent?.forEach(({ el, display, priority }) => {
            if (display) {
                el.style.setProperty('display', display, priority);
            } else {
                el.style.removeProperty('display');
            }
        });
        this._hiddenFloatingLightDomContent = null;
    }

    afterDisconnect() {
        this.clearBottomSheetRestoreTimeout();
        window.removeEventListener('resize', this.handleViewportResize);
        event.removeListener(this.anchorEl, 'click', this.manualCallback);
        document.removeEventListener('click', this.clickHandler, { capture: true });
        this.removeEventListener('wje-popup:content-ready', this._contentReadyHandler);
        this._contentReadyListenerAttached = false;
        this.backdrop?.removeEventListener('click', this.handleBackdropClick);
        this._portalBackdrop?.removeEventListener('click', this.handleBackdropClick);
        this._restoreContentFromPortal();
        this.cleanup?.();
    }

    beforeDraw(context, store, params) {
        this.cleanup?.();
    }

    /**
     * Draws the component for the popup.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        let slotAnchor = document.createElement('slot');
        slotAnchor.setAttribute('name', 'anchor');

        let slotArrow = document.createElement('slot');
        slotArrow.setAttribute('name', 'arrow');

        let backdrop = document.createElement('div');
        backdrop.setAttribute('part', 'backdrop');
        backdrop.classList.add('popup-backdrop');
        backdrop.addEventListener('click', this.handleBackdropClick);

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('native-popup');

        let slot = document.createElement('slot');

        let loader = document.createElement('div');
        loader.classList.add('popup-loader', 'overlay');
        loader.setAttribute('part', 'loader');
        loader.textContent = 'Loading...';

        if (this.loader) native.append(loader);

        native.append(slot);
        native.append(slotArrow);

        fragment.append(slotAnchor);
        fragment.append(backdrop);
        fragment.append(native);

        this.slotAnchor = slotAnchor;
        this.slotArrow = slotArrow;
        this.defaultSlot = slot;
        this.backdrop = backdrop;
        this.native = native;
        this.loaderEl = loader;

        return fragment;
    }

    /**
     * After Draws the component.
     */
    afterDraw() {
        this._restoreFloatingLightDomContentAfterRender();
        this.setAnchor();
        window.removeEventListener('resize', this.handleViewportResize);
        window.addEventListener('resize', this.handleViewportResize);

        if (!this._contentReadyListenerAttached) {
            this.addEventListener('wje-popup:content-ready', this._contentReadyHandler);
            this._contentReadyListenerAttached = true;
        }

        if (this.hasAttribute('active')) this.show(false);
        if (!this.hasAttribute('active')) this.hide(false);
    }

    /**
     * Sets the anchor for the popup.
     * Adds a click event listener to the anchor element.
     */
    setAnchor() {
        if (this.slotAnchor && typeof this.anchor === 'string') {
            const root = this.getRootNode();
            this.anchorEl = root.querySelector('#' + this.anchor);
        } else if (this.slotAnchor instanceof HTMLSlotElement) {
            this.anchorEl = this.slotAnchor.assignedElements({ flatten: true })[0];
        }

        if (this.manual) {
            event.addListener(this.anchorEl, 'click', null, this.manualCallback, { stopPropagation: true });
        }
    }

    manualCallback = (e) => {
        if (this.hasAttribute('disabled')) return;

        this.showHide();
    };

    /**
     * Zatvorí popup pri kliknutí mimo, pokiaľ to nastavenie povoľuje.
     * @param {MouseEvent} e Kliknutie zachytené na dokumente.
     */
    clickHandler = (e) => {
        if (this.stayOpen) return;

        const path = typeof e.composedPath === 'function' ? e.composedPath() : [];

        // If the click originated on any WJE menu/dropdown elements, treat it as an
        // internal interaction and DO NOT trigger outside-close. This keeps <wje-select>
        // open when a nested <wje-dropdown>/<wje-menu-item> is clicked, even if those
        // menus are portaled into <body>.
        const isMenuClick = path.some(
            (n) => n && (n.tagName === 'WJE-MENU-ITEM' || n.tagName === 'WJE-MENU')
            // ||
            // n.tagName === 'WJE-DROPDOWNs'
        );
        if (isMenuClick) return;

        const inside = path.includes(this) || (this.floatingEl && path.includes(this.floatingEl));
        if (!inside && this.hasAttribute('active')) this.hide(true);
    };

    /**
     * Spracuje kliknutie na mobilné pozadie a rešpektuje blokovanie zatvorenia kliknutím mimo.
     * @param {MouseEvent} e Kliknutie na pozadie.
     */
    handleBackdropClick = (e) => {
        if (!this.hasAttribute('active') || !this.floatingEl?.classList.contains('popup-mobile-sheet')) return;

        e.stopPropagation();
        if (!this.stayOpen) this.hide(true);
    };

    clearBottomSheetRestoreTimeout() {
        if (this._bottomSheetRestoreTimeout === null) return;

        window.clearTimeout(this._bottomSheetRestoreTimeout);
        this._bottomSheetRestoreTimeout = null;
    }

    handleViewportResize = () => {
        if (!this.mobilePresentation || !this.hasAttribute('active')) return;

        this.syncResponsivePresentation();
    };

    isBottomSheetActive() {
        return this.mobilePresentation === 'bottom-sheet' && window.innerWidth <= +this.mobileBreakPoint;
    }

    setBottomSheetState(isActive) {
        const native = this.floatingEl;
        const backdrop = this.backdropEl;

        if (!native || !backdrop) return;

        native.classList.add('popup-mobile-sheet');
        backdrop.classList.add('popup-mobile-sheet');
        native.classList.toggle('popup-active', isActive);
        backdrop.classList.toggle('popup-active', isActive);
    }

    clearBottomSheetState() {
        [this.native, this.backdrop, this._portalNative, this._portalBackdrop].forEach((el) => {
            el?.classList.remove('popup-mobile-sheet', 'popup-active');
        });
    }

    rebindPortaledRouter() {
        if (!this._portalShadow) return;

        const detail = {
            root: this._portalShadow,
            container: this._portalContainer,
            floating: this._portalNative,
        };

        document.dispatchEvent(new CustomEvent('wje-router:rebind', { bubbles: true, composed: true, detail }));
        if (typeof window.bindRouterLinks === 'function') {
            window.bindRouterLinks(this._portalShadow);
        }
    }

    syncResponsivePresentation() {
        const shouldUseBottomSheet = this.isBottomSheetActive();
        const isUsingBottomSheet = this.floatingEl?.classList?.contains('popup-mobile-sheet');

        if (shouldUseBottomSheet) {
            this.cleanup?.();
            this.cleanup = undefined;

            if (!this._portaled) {
                this._mountContentToPortal();
                this.rebindPortaledRouter();
            }

            this.setBottomSheetState(false);
            this.floatingEl?.getBoundingClientRect();
            this.backdropEl?.getBoundingClientRect();

            requestAnimationFrame(() => {
                if (!this.hasAttribute('active') || !this.isBottomSheetActive()) return;
                this.setBottomSheetState(true);
            });

            return;
        }

        if (isUsingBottomSheet) {
            this.clearBottomSheetRestoreTimeout();
            this.clearBottomSheetState();

            if (!this.portal && this._portaled) {
                this._restoreContentFromPortal();
            }
        }

        if (this.anchorEl && this.floatingEl) {
            this.floatingEl.classList.add('popup-active');
            this.cleanup?.();
            this.cleanup = autoUpdate(this.anchorEl, this.floatingEl, () => {
                this.reposition();
            });
            this.reposition();
        }
    }

    getBottomSheetTransitionDurationMs() {
        const parseDuration = (value) => {
            const trimmedValue = value?.trim();
            if (!trimmedValue) return 0;
            if (trimmedValue.endsWith('ms')) return Number.parseFloat(trimmedValue) || 0;
            if (trimmedValue.endsWith('s')) return (Number.parseFloat(trimmedValue) || 0) * 1000;

            return Number.parseFloat(trimmedValue) || 0;
        };

        const getMaxDuration = (el) => {
            if (!el) return 0;

            const computedStyles = getComputedStyle(el);
            const durations = computedStyles.transitionDuration.split(',');
            const delays = computedStyles.transitionDelay.split(',');
            const count = Math.max(durations.length, delays.length);

            let maxDuration = 0;

            for (let i = 0; i < count; i++) {
                const duration = parseDuration(durations[i] || durations[durations.length - 1]);
                const delay = parseDuration(delays[i] || delays[delays.length - 1]);

                maxDuration = Math.max(maxDuration, duration + delay);
            }

            return maxDuration;
        };

        const transitionDuration = Math.max(getMaxDuration(this.floatingEl), getMaxDuration(this.backdropEl));

        return transitionDuration || POPUP_MOBILE_SHEET_TRANSITION_FALLBACK_MS;
    }

    /**
     * Toggles the active attribute of the popup.
     */
    showHide() {
        if (this.hasAttribute('active')) {
            this.hide();
        } else {
            event.dispatchCustomEvent(this, 'wje-popup:beforeshow');
            this.show();
            event.dispatchCustomEvent(this, 'wje-popup:aftershow');
        }
    }

    /**
     * Repositions the popup.
     * Uses the floating-ui library to compute the position.
     */
    reposition() {
        if (this.floatingEl?.classList?.contains('popup-mobile-sheet')) return;

        const middleware = [];

        this.offsetCalc = +this.offset || 0;

        if (this.portal && this._portaled && this.floatingEl) {
            this.arrow = this.floatingEl.querySelector('[slot="arrow"]');
        } else if (this.slotArrow instanceof HTMLSlotElement) {
            this.arrow = this.slotArrow.assignedElements({ flatten: true })[0];
        }

        if (this.arrow) {
            middleware.push(
                arrow({
                    element: this.arrow,
                })
            );
            this.offsetCalc = Math.sqrt(2 * this.arrow.offsetWidth ** 2) / 2 + +this.offset;
        }

        middleware.push(offset(this.offsetCalc));

        middleware.push(flip());

        if (this.hasAttribute('size')) {
            middleware.push(
                size({
                    apply: ({ elements }) => {
                        if (this.contentAwareSize) {
                            Object.assign(elements.floating.style, {
                                minWidth: `${elements.reference.offsetWidth}px`,
                                width: '',
                            });
                            return;
                        }

                        Object.assign(elements.floating.style, {
                            minWidth: '',
                            width: `${elements.reference.offsetWidth}px`,
                        });
                    },
                })
            );
        }

        computePosition(this.anchorEl, this.floatingEl, {
            placement: this.placement || 'bottom',
            strategy: 'fixed',
            middleware: middleware,
        }).then(({ x, y, middlewareData, placement, strategy }) => {
            this.floatingEl.style.setProperty('--wje-popup-left', x + 'px');
            this.floatingEl.style.setProperty('--wje-popup-top', y + 'px');

            this.floatingEl.style.position = strategy;

            if (this.arrow) {
                const staticSide = {
                    top: 'bottom',
                    right: 'left',
                    bottom: 'top',
                    left: 'right',
                }[placement];

                if (middlewareData.arrow) {
                    const { width, height } = this.floatingEl.getBoundingClientRect();
                    let osX = middlewareData.arrow.x;
                    let osY = middlewareData.arrow.y;

                    Object.assign(this.arrow.style, {
                        left: osX !== null && osX !== undefined ? `${width / 2 - this.arrow.offsetWidth / 2}px` : '',
                        top: osY !== null && osY !== undefined ? `${height / 2 - this.arrow.offsetHeight / 2}px` : '',
                        [staticSide]: `${-this.arrow.offsetHeight / 2}px`,
                    });
                }
            }
        });

        event.dispatchCustomEvent(this, 'wje-popup:reposition', {
            data: { top: 'bottom', right: 'left', bottom: 'top', left: 'right' },
            context: this,
            event: this,
        });
    }

    /**
     * Mounts content to a portal container by creating or ensuring a portal root and mirroring
     * the host's classes, attributes, and slot contents onto the portal. This method manages the
     * movement of default and arrow slot content into the portal shadow DOM, while also setting
     * up necessary mutation observers to keep attributes in sync.
     * @returns {void} Does not return a value.
     */
    _mountContentToPortal() {
        if (this._portaled) return;

        this._ensurePortalRoot();

        if (!this._portalNative) {
            this._portalBackdrop = document.createElement('div');
            this._portalBackdrop.setAttribute('part', 'backdrop');
            this._portalBackdrop.classList.add('popup-backdrop');
            this._portalBackdrop.addEventListener('click', this.handleBackdropClick);

            this._portalNative = document.createElement('div');
            this._portalNative.setAttribute('part', 'native');
            this._portalNative.classList.add('native-popup');

            this._portalSlot = document.createElement('slot');
            this._portalArrowSlot = document.createElement('slot');
            this._portalArrowSlot.setAttribute('name', 'arrow');
            this._portalNative.append(this._portalSlot, this._portalArrowSlot);
        }

        this._portalShadow.append(this._portalBackdrop);
        this._portalShadow.append(this._portalNative);

        // Mirror host classes/attributes onto the portal host so :host(...) CSS works
        const mirrorAll = () => {
            for (const { name } of Array.from(this._portalContainer.attributes)) {
                if (name === 'data-wje-popup-portal') continue;
                this._portalContainer.removeAttribute(name);
            }
            for (const attr of Array.from(this.attributes)) {
                if (!attr.name.startsWith('on')) this._portalContainer.setAttribute(attr.name, attr.value ?? '');
            }
            this._portalContainer.setAttribute('class', this.getAttribute('class') || '');
        };
        mirrorAll();
        this._portalAttrObserver = new MutationObserver((records) => {
            for (const r of records) {
                if (r.type === 'attributes') {
                    const name = r.attributeName;
                    if (name.startsWith('on')) continue;
                    const val = this.getAttribute(name);
                    if (val === null) this._portalContainer.removeAttribute(name);
                    else this._portalContainer.setAttribute(name, val);
                }
            }
        });
        this._portalAttrObserver.observe(this, { attributes: true });

        // Move default slot content
        const defaultSlot = this.defaultSlot;
        const defNodes = (defaultSlot ? defaultSlot.assignedNodes({ flatten: true }) : []).filter(
            (n) => (n && n.nodeType === Node.ELEMENT_NODE) || (n && n.nodeType === Node.TEXT_NODE)
        );
        this._defPlaceholders = [];
        for (const n of defNodes) {
            const ph = document.createComment('wje-portal-default');
            this._defPlaceholders.push({ node: n, ph });
            if (n.parentNode) n.parentNode.insertBefore(ph, n.nextSibling);
            // move the actual content to the portal host (light DOM)
            this._portalContainer.append(n);
        }

        // Move arrow slot content if any
        const arrowNodes = (
            this.slotArrow instanceof HTMLSlotElement ? this.slotArrow.assignedNodes({ flatten: true }) : []
        ).filter((n) => (n && n.nodeType === Node.ELEMENT_NODE) || (n && n.nodeType === Node.TEXT_NODE));
        this._arrowPlaceholders = [];
        for (const n of arrowNodes) {
            const ph = document.createComment('wje-portal-arrow');
            this._arrowPlaceholders.push({ node: n, ph });
            if (n.parentNode) n.parentNode.insertBefore(ph, n.nextSibling);
            // move arrow light child next to others; it will project into <slot name="arrow">
            this._portalContainer.append(n);
        }

        this._floatingEl = this._portalNative;
        this._portaled = true;

        // na konci _mountContentToPortal()
        this._floatingEl = this._portalNative;
        this._portaled = true;

        event.dispatchCustomEvent(this, 'wje-router:rebind', {
            root: this._portalShadow,
            container: this._portalContainer,
            floating: this._portalNative,
        });
    }

    /**
     * Restores the content previously moved to a portal back to its original location.
     * This method handles restoring default slot content, arrow placeholders, disconnecting
     * attribute mirroring observers, and cleaning up elements and containers related to the portal.
     * Ensures all placeholders and native portal elements are properly removed from the DOM.
     * @returns {void} Does not return a value.
     */
    _restoreContentFromPortal() {
        if (!this._portaled) return;

        // Restore default slot content
        if (Array.isArray(this._defPlaceholders)) {
            for (const { node, ph } of this._defPlaceholders) {
                if (ph && ph.parentNode) {
                    ph.parentNode.insertBefore(node, ph);
                    ph.remove();
                }
            }
        }
        this._defPlaceholders = undefined;

        // Restore arrow content
        if (Array.isArray(this._arrowPlaceholders)) {
            for (const { node, ph } of this._arrowPlaceholders) {
                if (ph && ph.parentNode) {
                    ph.parentNode.insertBefore(node, ph);
                    ph.remove();
                }
            }
        }
        this._arrowPlaceholders = undefined;

        // Disconnect attribute mirroring
        if (this._portalAttrObserver) {
            this._portalAttrObserver.disconnect();
            this._portalAttrObserver = null;
        }

        // Remove portal native from DOM
        if (this._portalNative && this._portalNative.parentNode) {
            this._portalNative.remove();
        }
        if (this._portalBackdrop && this._portalBackdrop.parentNode) {
            this._portalBackdrop.remove();
        }

        this._floatingEl = undefined;
        this._portaled = false;

        // Optionally remove the portal container completely
        if (this._portalContainer) {
            this._portalContainer.remove();
            this._portalContainer = null;
            this._portalShadow = null;
        }

        // ... po vyčistení referencií
        const detail = { root: this.shadowRoot, container: this, floating: this.native };
        this.dispatchEvent(new CustomEvent('wje-portal:restored', { bubbles: true, composed: true, detail }));

        try {
            if (typeof window.bindRouterLinks === 'function') {
                window.bindRouterLinks(this.shadowRoot);
            }
            document.dispatchEvent(new CustomEvent('wje-router:rebind', { bubbles: true, composed: true, detail }));
        } catch {}
    }

    /**
     * Ensures that a portal root is created and initialized properly with a shadow DOM and attached styles.
     * If the portal root already exists, the method exits early.
     * The method creates a `div` element in the document body and attaches a shadow DOM to it.
     * It also applies the required styles to the shadow DOM, either using constructable stylesheets
     * or by appending a `<style>` element. Additionally, it copies CSS custom properties from the
     * component's computed styles to the portal host to ensure proper style resolution.
     * @returns {void} This method does not return a value.
     */
    _ensurePortalRoot() {
        if (this._portalContainer && this._portalShadow) return;

        const host = document.createElement('div');
        host.setAttribute('data-wje-popup-portal', '');
        const shadow = host.attachShadow({ mode: 'open' });

        // Attach styles in the portal shadow
        const sheetCandidate = this.constructor.cssStyleSheet;
        try {
            if (sheetCandidate instanceof CSSStyleSheet) {
                shadow.adoptedStyleSheets = [sheetCandidate];
            } else if (typeof sheetCandidate === 'string' && 'adoptedStyleSheets' in Document.prototype) {
                const sheet = new CSSStyleSheet();
                sheet.replaceSync(sheetCandidate);
                shadow.adoptedStyleSheets = [sheet];
            } else {
                const style = document.createElement('style');
                style.textContent =
                    typeof sheetCandidate === 'string' ? sheetCandidate : sheetCandidate?.toString?.() || '';
                shadow.append(style);
            }
        } catch (e) {
            // Fallback if constructable stylesheets are not supported
            const style = document.createElement('style');
            style.textContent =
                typeof sheetCandidate === 'string' ? sheetCandidate : sheetCandidate?.toString?.() || '';
            shadow.append(style);
        }

        // Copy CSS custom properties from the component to the portal host so variables resolve
        const comp = getComputedStyle(this);
        for (let i = 0; i < comp.length; i++) {
            const prop = comp[i];
            if (prop.startsWith('--')) {
                host.style.setProperty(prop, comp.getPropertyValue(prop));
            }
        }

        if (this.getAttribute('portal') === 'dialog' || (this.isBottomSheetActive() && this.findDialog(this))) {
            const dialog = this.findDialog(this);

            if (dialog) {
                dialog.append(host);
            } else {
                document.body.append(host);
            }
        } else {
            document.body.append(host);
        }

        this._portalContainer = host;
        this._portalShadow = shadow;
    }

    findDialog(el) {
        while (el) {
            const d = el.closest?.('wje-dialog');
            if (d) return d;
            el = el.getRootNode().host || el.parentElement;
        }
        return null;
    }

    /**
     * Displays the popup by portaling the content, managing the loader state, and attaching event handlers.
     * Optionally dispatches a custom event when the popup is shown.
     * @param {boolean} [dispatchEvent] Indicates whether to dispatch a custom event ('wje-popup:show') when the popup is shown.
     * @returns {void} Does not return any value.
     */
    show(dispatchEvent = true) {
        this.clearBottomSheetRestoreTimeout();

        // Notify globally that a popup is being opened
        event.dispatchCustomEvent(document, 'wje-popup:opened', { popup: this });

        // 1) If portal is enabled, mount lazily on open
        if (this.portal || this.isBottomSheetActive()) {
            this._mountContentToPortal();

            this.rebindPortaledRouter();
        }

        // 2) Loader handling
        if (this.loader) {
            this._showLoader();
        }

        // 3) Fire event (unchanged)
        if (dispatchEvent) {
            event.dispatchCustomEvent(this, 'wje-popup:show');
        }

        // 4) Activate and start autoUpdate
        if (this.isBottomSheetActive()) {
            this.setBottomSheetState(false);
            this.floatingEl?.getBoundingClientRect();
            this.backdropEl?.getBoundingClientRect();

            requestAnimationFrame(() => {
                if (!this.hasAttribute('active')) return;
                this.setBottomSheetState(true);
            });

            document.addEventListener('click', this.clickHandler, { capture: true });
        } else if (this.anchorEl && this.floatingEl) {
            this.clearBottomSheetState();
            this.floatingEl?.classList?.add('popup-active');

            this.cleanup?.();
            this.cleanup = autoUpdate(this.anchorEl, this.floatingEl, () => {
                this.reposition();
            });

            document.addEventListener('click', this.clickHandler, { capture: true });
        }

        if (!this.hasAttribute('active')) {
            this.setAttribute('active', '');
        }
    }

    /**
     * Hides the popup.
     * Removes the popup-active class from the floating element.
     * Cleans up the auto update for repositioning.
     */
    hide(dispatchEvent = true) {
        if (dispatchEvent) {
            event.dispatchCustomEvent(this, 'wje-popup:hide');
        }

        this.cleanup?.();
        this.cleanup = undefined;

        document.removeEventListener('click', this.clickHandler, { capture: true });

        const shouldAnimateBottomSheetClose = this.floatingEl?.classList?.contains('popup-mobile-sheet');

        if (shouldAnimateBottomSheetClose) {
            this.backdropEl?.classList?.remove('popup-active');
            this.floatingEl?.classList?.remove('popup-active');
            this.clearBottomSheetRestoreTimeout();
            this._bottomSheetRestoreTimeout = window.setTimeout(() => {
                this.clearBottomSheetState();

                if (this._portaled) {
                    this._restoreContentFromPortal();
                }

                this._bottomSheetRestoreTimeout = null;
            }, this.getBottomSheetTransitionDurationMs());
        } else {
            this.floatingEl?.classList?.remove('popup-active');
            this.clearBottomSheetState();

            // If content is in portal, restore it lazily on close back into the element
            if (this._portaled) {
                this._restoreContentFromPortal();
            }
        }

        if (this.hasAttribute('active')) {
            this.removeAttribute('active');
        }
    }

    /**
     * Removes the active attribute when the popup is hidden.
     */
    handleHide = () => {
        this.removeAttribute('active');
    };

    _showLoader() {
        const floating = this.floatingEl;

        if (!(floating instanceof HTMLElement) || !(this.loaderEl instanceof HTMLElement)) return;

        floating.classList.add('loading');
        this.loaderEl.classList.remove('fade-out');

        if (this.loaderEl.parentElement !== floating) {
            floating.prepend(this.loaderEl);
        }
    }

    _hideLoader() {
        this.native?.classList?.remove('loading');
        this._portalNative?.classList?.remove('loading');
        this.floatingEl?.classList?.remove('loading');

        if (this.loaderEl instanceof HTMLElement) {
            this.loaderEl.classList.remove('fade-out');
            this.loaderEl.remove();
        }
    }

    markContentReady() {
        this.loader = false;
    }
}
