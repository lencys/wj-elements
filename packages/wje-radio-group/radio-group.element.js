import { FormAssociatedElement } from '../internals/form-associated-element.js';
import { event } from '../utils/event.js';
import Radio from '../wje-radio/radio.js';
import styles from './styles/styles.css?inline';

/**
 * `RadioGroup` is a custom web component that represents a group of radio buttons.
 * @summary This element represents a group of radio buttons.
 * @documentation https://elements.webjet.sk/components/radio-group
 * @status stable
 * @augments {FormAssociatedElement}
 * @slot - The default slot for the radio group.
 * @cssproperty [--wje-input-required-label-symbol=none] - Optional required marker after the group label.
 * @cssproperty [--wje-radio-group-label-font-size=inherit] - Text size of the question above the options.
 * @cssproperty [--wje-radio-group-label-font-weight=inherit] - Emphasis of the question above the options.
 * @cssproperty [--wje-radio-group-label-line-height=inherit] - Vertical spacing for multiline questions.
 * @tag wje-radio-group
 */

export default class RadioGroup extends FormAssociatedElement {
    #defaultValue;

    /**
     * Creates an instance of RadioGroup.
     * @class
     */
    constructor() {
        super();

        this.invalid = false;
        this.pristine = true;
    }

    /**
     * Setter for the value attribute.
     * @param {string} value The value to set.
     */
    set value(value) {
        this.pristine = false;
        this.internals.setFormValue(value);
        if (value === null || value === undefined) this.removeAttribute('value');
        else this.setAttribute('value', value);
    }

    /**
     * Getter for the value attribute.
     * @returns {string} The value of the attribute.
     */
    get value() {
        return this.getAttribute('value');
    }
    /**
     * Setter for the name attribute.
     * @param {string} value The name to set.
     */
    set required(value) {
        if (value === null || value === undefined) {
            this.removeAttribute('required');
        } else {
            this.setAttribute('required', '');
        }
    }

    /**
     * Getter for the name attribute.
     * @returns {boolean}
     */
    get required() {
        return this.hasAttribute('required');
    }

    /**
     * Setter for the label attribute.
     * @param {string} value The label to set.
     */
    set label(value) {
        if (value === null || value === undefined) {
            this.removeAttribute('label');
        } else {
            this.setAttribute('label', value);
        }
    }

    /**
     * Getter for the label attribute.
     * @returns {string|null}
     */
    get label() {
        return this.getAttribute('label');
    }

    className = 'RadioGroup';

    /**
     * Returns the CSS styles for the component.
     * @static
     * @returns {CSSStyleSheet}
     */
    static get cssStyleSheet() {
        return styles;
    }

    static get observedAttributes() {
        return ['required', 'value', 'disabled', 'invalid', 'label'];
    }

    /**
     * Updates the selected radio without redrawing the whole group.
     * @param {string} name Determines whether to update the selected option or redraw the group.
     * @param {string|null} oldValue Attribute contents before the change.
     * @param {string|null} newValue Updated attribute contents or null after removal.
     */
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue) return;
        if (name === 'value' && this.input) {
            this.#syncSelection();
            return;
        }
        super.attributeChangedCallback?.(name, oldValue, newValue);
        this.syncAria();
    }

    /**
     * Captures the initial selection before the value attribute changes.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        if (this.#defaultValue === undefined) this.#defaultValue = this.value;
        this.syncAria();
    }

    /**
     * Restores the initial selection without emitting a change event.
     */
    formResetCallback() {
        this.value = this.#defaultValue;
        this.invalid = false;
        this.pristine = true;
        this.syncAria();
    }

    /**
     * Synchronizes the checked radio, validation input and submitted value.
     */
    #syncSelection() {
        const radio = this.value ? this.getRadioByValue(this.value) : null;
        this.removeCheck();
        if (radio) radio.checked = true;
        this.input.value = this.value ?? '';
        this.internals.setFormValue(this.value);
        this.validate();
        this.syncAria();
    }

    /**
     * Draws the component for the radio group.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        let native = document.createElement('div');
        native.classList.add('native-radio-group', this.hasAttribute('inline') ? 'wje-inline' : 'ddd');

        let input = document.createElement('input');
        input.type =  'text';
        input.name = this.name;
        input.disabled = this.disabled;
        input.required = this.required;
        input.value = this.value || '';
        input.classList.add('input-hidden');

        let slot = document.createElement('slot');

        let label = document.createElement('label');
        label.innerText = this.label;
        if (this.value && !this.hasAttribute('error')) label.classList.add('fade');

        if (this.label) {
            native.append(label);
        }

        // Error
        let errorSlot = document.createElement('slot');
        errorSlot.setAttribute('name', 'error');

        let error = document.createElement('div');
        error.setAttribute('slot', 'error');

        native.append(input);
        native.append(slot);
        native.append(errorSlot);

        this.append(error);

        fragment.append(native);

        this.input = input;

        return fragment;
    }

    /**
     * Adds event listeners after the component is drawn. Handles the selection of radio buttons.
     */
    afterDraw() {
        if (this.value) this.#syncSelection();
        else this.validate();

        if (this.invalid) {
            this.showInvalidMessage();
        }

        this.addEventListener('wje-radio:change', (e) => {
            this.checkRadio(e.target);

            this.validate();

            this.pristine = false;
            this.propagateValidation();

            if (this.invalid) {
                this.invalid = false;
                // this.errorMessage.textContent = '';
                this.internals.setValidity({}, '');
            }
            this.syncAria();
        });

        this.input.addEventListener('input', (e) => {
            this.validate();

            this.pristine = false;
            this.propagateValidation();

            event.dispatchCustomEvent(this, 'wje-radio-group:change');
        });

        this.addEventListener('invalid', (e) => {
            this.invalid = true;
            this.pristine = false;

            this.showInvalidMessage();
        });

    }

    /**
     * Syncs ARIA attributes on the host element.
     */
    syncAria() {
        const label = this.label?.trim();
        const requiredInvalid = this.required && !this.value;
        const invalid = this.invalid || requiredInvalid;

        this.setAriaState({
            role: 'radiogroup',
            required: this.required,
            invalid,
            disabled: this.disabled,
            ...(label ? { label } : {}),
        });
    }

    /**
     * Returns the radio button with the given value.
     * @param {string} value The value of the radio button.
     * @returns {Radio} The radio button.
     */
    getRadioByValue(value) {
        return this.getAllElements().find((el) => el instanceof Radio && el.value === value);
    }

    /**
     * Removes the check from all radio buttons.
     */
    removeCheck() {
        this.getAllElements().forEach((el) => {
            if (el instanceof Radio) el.checked = false;
        });
    }

    /**
     * Sets the given radio button to checked.
     * @param {Radio} radio The selected radio.
     * @returns {boolean} Whether a radio was selected.
     */
    checkRadio(radio) {
        if (!radio) return false;
        this.value = radio.value;
        this.input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        return true;
    }

    /**
     * Retrieves all direct child elements of the current element.
     * @returns {HTMLElement[]} An array of child elements.
     */
    getAllElements() {
        return Array.from(this.children);
    }
}
