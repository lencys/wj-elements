import { default as WJElement, event } from '../wje-element/element.js';
import '../wje-button/button.element.js';
import '../wje-icon/icon.element.js';
import styles from './styles/styles.css?inline';

/**
 * `Dialog` is a custom web component that represents a dialog.
 * @summary This element represents a dialog.
 * @documentation https://elements.webjet.sk/components/dialog
 * @status stable
 * @augments {WJElement}
 * @slot header - Slot for the header content.
 * @slot body - Slot for the body content.
 * @slot footer - Slot for the footer content.
 * @csspart dialog - The dialog wrapper.
 * @csspart header - The header of the dialog.
 * @csspart body - The body of the dialog.
 * @csspart footer - The footer of the dialog.
 * @csspart close - The close button of the dialog.
 * @cssproperty [--wje-dialog-background=var(--wje-background-color)] - Specifies the background color of the dialog.
 * @cssproperty [--wje-dialog-color=var(--wje-text-color)] - Defines the text color within the dialog.
 * @cssproperty [--wje-dialog-padding=1rem] - Controls the padding inside the dialog.
 * @cssproperty [--wje-dialog-border-radius=0.5rem] - Sets the border radius for the dialog's corners.
 * @cssproperty [--wje-dialog-box-shadow=0 2px 10px rgba(0, 0, 0, 0.1)] - Applies a shadow effect to the dialog.
 * @tag wje-dialog
 */

export default class Dialog extends WJElement {
    static _instanceId = 0;
    /**
     * @class
     */
    constructor() {
        super();
        this._instanceId = ++Dialog._instanceId;
        this._opening = false;
    }

    /**
     * Sets the value of the 'headline' attribute.
     * @param {string} value The new value for the 'headline' attribute.
     */
    set headline(value) {
        this.setAttribute('headline', value);
    }

    /**
     * Retrieves the value of the "headline" attribute from the element.
     * If the "headline" attribute is not present, returns an empty string.
     * @returns {string} The headline attribute value or an empty string if not set.
     */
    get headline() {
        return this.getAttribute('headline') || '';
    }

    /**
     * Sets the headline of the dialog.
     * @param value
     */
    set placement(value) {
        this.setAttribute('placement', value);
    }

    /**
     * Gets the headline of the dialog.
     * @returns {string|string}
     */
    get placement() {
        return this.getAttribute('placement') || 'slide-up';
    }

    /**
     * Sets the headline of the dialog.
     * @param value
     */
    set async(value) {
        this.setAttribute('async', '');
    }

    /**
     * Gets the headline of the dialog.
     * @returns {boolean}
     */
    get async() {
        return this.hasAttribute('async');
    }

    /**
     * Sets the headline of the dialog.
     * @param value
     */
    set closeHidden(value) {
        if (value) this.setAttribute('close-hidden', '');
    }

    /**
     * Gets the headline of the dialog.
     * @returns {boolean}
     */
    get closeHidden() {
        return !!this.hasAttribute('close-hidden');
    }

    set hiddenHeader(value) {
        if (value) this.setAttribute('hidden-header', '');
    }

    get hiddenHeader() {
        return !!this.hasAttribute('hidden-header');
    }

    set hiddenFooter(value) {
        if (value) this.setAttribute('hidden-footer', '');
    }

    get hiddenFooter() {
        return !!this.hasAttribute('hidden-footer');
    }

    /**
     * Sets the headline of the dialog.
     * @type {string}
     */
    className = 'Dialog';

    /**
     * Returns the CSS styles for the component.
     * @returns {*}
     */
    static get cssStyleSheet() {
        return styles;
    }

    /**
     * Returns the list of attributes to observe for changes.
     * @returns {*[]}
     */
    static get observedAttributes() {
        return [];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
    }

    /**
     * Draws the component.
     * @param {object} context The context for drawing.
     * @param {object} store The store for drawing.
     * @param {object} params The parameters for drawing.
     * @returns {DocumentFragment}
     */
    draw(context, store, params) {
        let fragment = document.createDocumentFragment();

        this.classList.add('fade', this.placement, params.size);

        let dialog = document.createElement('dialog');
        dialog.setAttribute('part', 'dialog');
        dialog.classList.add('modal-dialog');
        dialog.addEventListener('close', this.onNativeDialogClose);

        fragment.appendChild(dialog);

        this.dialog = dialog;
        this.syncHostOpenState();

        return fragment;
    }

    /**
     * Draws the component after it has been drawn.
     * @param {object} context The context for drawing.
     * @param {object} store The store for drawing.
     * @param {object} params The parameters for drawing.
     */
    afterDraw(context, store, params) {
        if (params.trigger) {
            event.addListener(document, params.trigger, null, this.onOpen);
        }
    }

    /**
     * Creates the dialog body.
     * @param dialog
     */
    htmlDialogBody(dialog) {
        const dialogId = this.id || `wje-dialog-${this._instanceId}`;
        dialog.replaceChildren();

        let icon = document.createElement('wje-icon');
        icon.setAttribute('name', 'x');
        icon.setAttribute('slot', 'icon-only');

        let close = document.createElement('wje-button');
        close.setAttribute('fill', 'link');
        close.setAttribute('size', 'small');
        close.setAttribute('part', 'close');
        close.setAttribute('label', 'Close dialog');
        close.addEventListener('click', (e) => {
            this.close(e);
        });

        let header = document.createElement('div');
        header.setAttribute('part', 'header');
        header.classList.add('dialog-header');
        header.id = `${dialogId}-header`;
        if (this.hasAttribute('headline')) {
            const headline = document.createElement('span');
            headline.setAttribute('part', 'headline');
            headline.textContent = this.headline;
            header.append(headline);
        }

        let slotHeader = document.createElement('slot');
        slotHeader.setAttribute('name', 'header');

        const headerActions = document.createElement('div');
        headerActions.classList.add('header-actions');
        headerActions.setAttribute('part', 'header-actions');
        headerActions.appendChild(slotHeader);

        let contentSlot = document.createElement('slot');

        let body = document.createElement('div');
        body.setAttribute('part', 'body');
        body.classList.add('dialog-content');
        body.id = `${dialogId}-body`;

        let footer = document.createElement('div');
        footer.setAttribute('part', 'footer');
        footer.classList.add('dialog-footer');

        let slotFooter = document.createElement('slot');
        slotFooter.setAttribute('name', 'footer');
        slotFooter.id = 'footerSlot';
        slotFooter.addEventListener('slotchange', () => this.updateHasFooter());

        close.appendChild(icon);

        if (!this.closeHidden) header.appendChild(close);

        header.appendChild(headerActions);
        body.appendChild(contentSlot);
        footer.appendChild(slotFooter);

        if (!this.hiddenHeader) dialog.appendChild(header);
        dialog.appendChild(body);
        if (!this.hiddenFooter) dialog.appendChild(footer);

        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-describedby', body.id);
        if (!this.hiddenHeader) {
            dialog.setAttribute('aria-labelledby', header.id);
            dialog.removeAttribute('aria-label');
        } else {
            dialog.removeAttribute('aria-labelledby');
            if (this.headline) {
                dialog.setAttribute('aria-label', this.headline);
            } else {
                dialog.removeAttribute('aria-label');
            }
        }

        Promise.resolve().then(() => this.updateHasFooter());
    }

    /**
     * Closes the dialog.
     * @param e
     */
    close(e) {
        this.onClose(e);
    }

    /**
     * Before the component is disconnected.
     */
    beforeDisconnect() {
        if (this.params?.trigger) {
            event.removeListener(document, this.params?.trigger, null, this.onOpen);
        }

        this.dialog?.removeEventListener('close', this.onNativeDialogClose);
    }

    /**
     * Before the dialog opens.
     */
    beforeOpen(dialog, trigger) {
        // Hook for extending behavior before the dialog opens
    }

    /**
     * After the dialog opens.
     */
    afterOpen(dialog, trigger) {
        // Hook for extending behavior after the dialog opens
    }

    /**
     * Before the dialog closes.
     */
    beforeClose(dialog, trigger) {
        // Hook for extending behavior before the dialog closes
    }

    /**
     * After the dialog closes.
     */
    afterClose(dialog, trigger) {
        // Hook for extending behavior after the dialog closes
    }

    /**
     * Opens the dialog.
     * @param e
     */
    onOpen = (e) => {
        if (!this.dialog || this.dialog.open || this._opening) return;
        this._opening = true;

        setTimeout(() => {
            Promise.resolve().then(() => this.beforeOpen(this, e)).then(() => {
                if (!this.dialog || this.dialog.open) return;
                this.dialog.replaceChildren();
                this.htmlDialogBody(this.dialog);

                this.dialog.showModal(); // Now open the dialog
                this.syncHostOpenState();
                this.dialog.setAttribute('aria-modal', 'true');

                if (this.dialog.open) {
                    Promise.resolve(this.afterOpen(this, e));
                }
            }).catch((err) => {
                console.error(err);
            }).finally(() => {
                this._opening = false;
            });
        }, 0);
    }

    /**
     * Closes the dialog.
     * @param {object} e
     */
    onClose = (e) => {
        Promise.resolve(this.beforeClose(this, e)).then((res) => {
            if (!this.dialog || typeof this.dialog.close !== 'function') return;

            if (this.dialog.open) {
                this.dialog.close(); // Now close the dialog
            }
            this.dialog.removeAttribute('aria-modal');
            this.syncHostOpenState();

            if (!this.dialog.open) {
                Promise.resolve(this.afterClose(this, e));
            }
        });
    };

    onNativeDialogClose = () => {
        this.dialog?.removeAttribute('aria-modal');
        this.removeAttribute('open');
    };

    syncHostOpenState = () => {
        this.toggleAttribute('open', !!this.dialog?.open);
    };

    /**
     * Registers an event listener on the provided button that triggers a blocking UI element
     * and executes a given promise when the button is clicked.
     * @param {HTMLElement} button The button element to attach the event listener to.
     * @param {Function} promise A function that returns a promise to be executed when the button is clicked.
     */
    registerBlockingEvent(button, promise) {
        button.addEventListener('wje-button:click', async (e) => {
            let blockingElement = document.createElement('div');
            blockingElement.classList.add('blocking-element');

            let icon = document.createElement('wje-icon');
            icon.setAttribute('name', 'loader-2');
            icon.setAttribute('size', '2x-large');

            blockingElement.appendChild(icon);

            let scrollOffset = this.dialog.scrollTop;
            blockingElement.style.top = `${scrollOffset}px`;
            blockingElement.style.bottom = `-${scrollOffset}px`;

            this.dialog.appendChild(blockingElement);

            await promise()
                .then((res) => {
                    this.close();
                    blockingElement.remove();
                })
                .catch((err) => {
                    console.error(err);
                    blockingElement.remove();
                });
        });
    }

    updateHasFooter() {
        // If footer is intentionally hidden, ensure it doesn't reserve space
        if (this.hiddenFooter) {
            const footerEl = this.shadowRoot?.querySelector('.dialog-footer');
            if (footerEl) footerEl.setAttribute('hidden', '');
            this.removeAttribute('has-footer');
            return;
        }
        const slot = this.shadowRoot?.getElementById('footerSlot');
        if (!slot) {
            this.removeAttribute('has-footer');
            return;
        }

        const assigned = slot.assignedNodes({ flatten: true });
        const hasContent = assigned.some((n) => {
            if (n.nodeType === Node.ELEMENT_NODE) return true;
            if (n.nodeType === Node.TEXT_NODE) return n.textContent.trim().length > 0;
            return false;
        });

        // Prefer toggling the actual footer element so CSS/spacing is always correct
        const footerEl = this.shadowRoot?.querySelector('.dialog-footer');
        if (footerEl) footerEl.toggleAttribute('hidden', !hasContent);

        // Keep host attribute too (harmless, may be used elsewhere)
        this.toggleAttribute('has-footer', hasContent);
    }
}
