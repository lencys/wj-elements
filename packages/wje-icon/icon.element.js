import { default as WJElement } from '../wje-element/element.js';
import { getSvgContent, getUrl } from './service/service.js';
import styles from './styles/styles.css?inline';

/**
 * @summary Loads a static SVG from a URL or registered icon library when the icon enters the viewport.
 * @documentation https://elements.webjet.sk/components/icon
 * @status stable
 * @augments WJElement
 * @attribute {string} src - Direct SVG URL. Takes precedence over a named icon.
 * @attribute {string} name - Icon name passed to the library resolver.
 * @attribute {string} library - The registered icon library to use. Defaults to "default".
 * @attribute {boolean} filled - Requests the filled variant instead of the outline variant.
 * @attribute {string} label - Accessible name for an informative icon.
 * @csspart native - Wrapper that centers the SVG within the icon.
 * @csspart svg - The sanitized SVG displayed by the icon.
 * @cssproperty [--wje-icon-size=1rem] - The size of the icon element
 * @cssproperty [--wje-icon-width=var(--wje-icon-size, 100%)] - The width of the icon element
 * @cssproperty [--wje-icon-height=var(--wje-icon-size, 100%)] - The height of the icon element
 * @tag wje-icon
 */
export default class Icon extends WJElement {
    #observer;

    /**
     * Creates an instance of IconElement.
     * @class
     */
    constructor() {
        super();
    }

    /**
     * Sets the name of the icon.
     * @type {string}
     */
    className = 'Icon';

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
        return ['name', 'filled', 'label', 'src', 'library'];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        this.syncAria();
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

        this.classList.add('lazy-loaded-image', 'lazy');

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('native-icon');

        this.url = getUrl(this);

        fragment.appendChild(native);

        this.native = native;

        return fragment;
    }

    /**
     * Loads the current source lazily and keeps late responses out of subsequent renders.
     */
    afterDraw() {
        this.syncAria();
        const { native, url } = this;
        this.#observer = new IntersectionObserver(async (entries, observer) => {
            if (!entries.some((entry) => entry.isIntersecting) || this.native !== native) return;

            observer.disconnect();
            this.classList.remove('lazy');
            const svg = await getSvgContent(url);
            if (!svg || this.native !== native || !this.isConnected) return;

            svg.setAttribute('part', 'svg');
            native.replaceChildren(svg);
        });

        this.#observer.observe(native);
    }

    /**
     * Stops watching the old wrapper before a redraw or removal.
     */
    beforeDisconnect() {
        this.#observer?.disconnect();
    }

    /**
     * Sync ARIA attributes on host.
     */
    syncAria() {
        const ariaLabel = this.getAttribute('aria-label');
        const label = this.getAttribute('label');

        if (ariaLabel || label) {
            if (!this.hasAttribute('role')) {
                this.setAttribute('role', 'img');
            }
            if (!ariaLabel && label) {
                this.setAriaState({ label });
            }
            this.removeAttribute('aria-hidden');
        } else {
            this.setAttribute('aria-hidden', 'true');
        }
    }

    /**
     * Handles attribute changes for ARIA sync.
     * @param {string} name
     * @param {string|null} oldValue
     * @param {string|null} newValue
     */
    attributeChangedCallback(name, oldValue, newValue) {
        if (super.attributeChangedCallback) {
            super.attributeChangedCallback(name, oldValue, newValue);
        }

        if (name === 'label' && oldValue !== newValue) {
            this.syncAria();
        }
    }
}
