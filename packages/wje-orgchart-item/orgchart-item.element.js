import { default as WJElement, event } from '../wje-element/element.js';
import styles from './styles/styles.css?inline';

/**
 * @summary OrgchartItem is a custom web component that extends WJElement.
 * @documentation https://elements.webjet.sk/components/OrgchartItem
 * @status stable
 * @augments WJElement
 * @attribute {boolean} boss - The boss of the orgchart item (default: false).
 * @attribute {boolean} virtual - Renders the item as a structural connector without its own card or expander.
 * @slot - The default slot for the orgchart item.
 * @slot child - The child slot for the orgchart item.
 * @csspart - Styles the element.
 * @csspart native - Styles the native element.
 * @csspart expander - Styles the expander element.
 * // @fires wje-orgchart-item:click - Emitted when the item card is clicked.
 * @tag wje-orgchart-item
 */
export default class OrgchartItem extends WJElement {
    /**
     * Creates an instance of OrgchartItem.
     * @class
     */
    constructor() {
        super();
    }

    /**
     * Sets the boss of the orgchart item.
     * @param value
     */

    set boss(value) {
        if (value) this.setAttribute('boss', value);
    }

    /**
     * Gets the boss of the orgchart item.
     * @returns {boolean}
     */

    get boss() {
        return this.hasAttribute('boss');
    }

    /**
     * Sets whether the item should render only as a structural connector.
     * @param {boolean} value True when the item should not render its own card.
     */
    set virtual(value) {
        this.toggleAttribute('virtual', Boolean(value));
    }

    /**
     * Gets whether the item renders only as a structural connector.
     * @returns {boolean} True when the item has the virtual attribute.
     */
    get virtual() {
        return this.hasAttribute('virtual');
    }

    className = 'OrgchartItem';

    /**
     * Returns the CSS styles for the component.
     * @static
     * @returns {CSSStyleSheet}
     */
    static get cssStyleSheet() {
        return styles;
    }

    /**
     * Returns attributes that trigger a redraw when they change.
     * @returns {Array<string>} Attribute names that require a new template render.
     */
    static get observedAttributes() {
        return ['virtual'];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
    }

    beforeDraw() {
        if (this.parentElement && this.parentElement.tagName === 'WJE-ORGCHART-GROUP') {
            this.classList.add('parent-group');
        }
    }

    /**
     * Draws the component for the org chart item.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('orgchart-item');

        let card = document.createElement('wje-card');
        card.setAttribute('part', 'card');

        let slot = document.createElement('slot');

        let child = document.createElement('slot');
        child.setAttribute('name', 'child');

        let expander = document.createElement('div');
        expander.setAttribute('part', 'expander');
        expander.classList.add('expander');
        expander.textContent = '-';

        card.appendChild(slot);
        if (!this.virtual && this.children.length > 0 && Array.from(this.children).some((el) => el.tagName === 'WJE-ORGCHART'))
            card.appendChild(expander); // if the orgchart item has children and

        if (!this.virtual) native.appendChild(card);
        native.appendChild(child);

        fragment.appendChild(native);

        this.expander = expander;
        this.card = card;

        return fragment;
    }

    /**
     * After Draws the component for the org chart item.
     */
    afterDraw() {
        if (!this.virtual) this.card.addEventListener('click', this.handleItemClick);
        this.expander.addEventListener('click', this.toggleChildren);
    }

    handleItemClick = (e) => {
        if (e.composedPath().includes(this.expander)) return;

        e.stopPropagation();
        event.dispatchCustomEvent(this, 'wje-orgchart-item:click', {
            target: this,
            originalEvent: e,
        });
    };

    /**
     * Toggles the children of the orgchart item.
     * @param e The event object.
     */
    toggleChildren = (e) => {
        e.stopPropagation();
        this.classList.toggle('collapse');
        if (this.classList.contains('collapse')) e.target.textContent = '+';
        else e.target.textContent = '-';
    };
}
