import { optionField } from '../utils/keys.js';
import { FormAssociatedElement } from '../internals/form-associated-element.js';
import { event } from '../utils/event.js';
import { Localizer } from '../utils/localize.js';
import Button from '../wje-button/button.js';
import Popup from '../wje-popup/popup.js';
import Icon from '../wje-icon/icon.js';
import Label from '../wje-label/label.js';
import Chip from '../wje-chip/chip.js';
import Input from '../wje-input/input.js';
import Option from '../wje-option/option.js';
import Options from '../wje-options/options.js';
import Checkbox from '../wje-checkbox/checkbox.js';
import styles from './styles/styles.css?inline';

/**
 * @summary Selects one or more options from a list.
 * @slot - Options or a remote options source.
 * @slot status-icon - Optional field icon before the arrow, independent of the selected option.
 * @slot footer - Content below the list of options.
 * @slot error - Custom validation message.
 * @cssproperty [--wje-select-font-size=14px] - Font size of the selected text and placeholder.
 */
export class Select extends FormAssociatedElement {
	#defaultValues;
	static _instanceId = 0;
	static portalStyles = `
		[data-wje-select-portal] .options-wrapper {
			display: grid;
			grid-template-rows: minmax(0, 1fr) auto;
			box-sizing: border-box;
			min-width: 100%;
			border-width: var(--wje-select-options-border-width, 1px);
			border-style: var(--wje-select-options-border-style, solid);
			border-color: var(--wje-select-options-border-color, var(--wje-border-color, #dcdfe3));
			border-radius: var(--wje-select-options-border-radius, var(--wje-border-radius, 4px));
			margin-top: calc(0px - var(--wje-select-border-width, 1px));
			background-color: var(--wje-select-options-background-color, var(--wje-color-contrast-0, #fff));
			overflow: hidden;
		}

		[data-wje-select-portal] .find {
			margin-block: var(--wje-select-find-margin-block, .5rem);
			margin-inline: var(--wje-select-find-margin-inline, .5rem);
			width: var(--wje-select-find-width, calc(100% - 1rem));
		}

		[data-wje-select-portal] .list {
			overflow: auto;
			position: relative;
		}

		[data-wje-select-portal] .list:has(.empty:not([hidden])) {
			min-height: 44px;
		}

		[data-wje-select-portal] .empty {
			position: absolute;
			inset: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			padding: var(--wje-spacing-small, 1rem);
			color: var(--wje-select-color, inherit);
			text-align: center;
			background-color: var(--wje-select-options-background-color, var(--wje-color-contrast-0, #fff));
			pointer-events: none;
		}

		[data-wje-select-portal] .empty[hidden] {
			display: none;
		}

		[data-wje-select-portal] .options-wrapper:has(> .find) {
			grid-template-rows: auto minmax(0, 1fr) auto;
		}
	`;
	#addedOptions = [];
	#htmlOptions = [];
	#portaledOptionRecords = [];
	#portaledFooterRecords = [];
	#stopWatchingDialog;
	#remoteOptionsLoaded = false;
	#isRemoteOptionsLoading = false;

	constructor() {
		super();
		this.localizer = new Localizer(this);
		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the counter element, initially null.
		 * @private
		 */
		this.counterEl = null;

		/**
		 * @type {boolean}
		 * @description Tracks whether the select element was previously opened, initially false.
		 * @private
		 * @default {boolean} false
		 */
		this._wasOppened = false;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the native select element, initially null.
		 */
		this.native = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the popup element, initially null.
		 */
		this.popup = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the label element, initially null.
		 */
		this.labelElement = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the slot start element, initially null.
		 */
		this.slotStart = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the slot end element, initially null.
		 */
		this.slotEnd = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the input element, initially null.
		 */
		this.input = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the visible selected text element, initially null.
		 */
		this.displayText = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the chips element, initially null.
		 */
		this.chips = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the clear button element, initially null.
		 */
		this.clear = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the list element, initially null.
		 */
		this.list = null;

		/**
		 * @type {HTMLElement|null}
		 * @description A reference to the empty state element, initially null.
		 */
		this.emptyState = null;

		this._value = [];
		this._selectedOptions = [];
		this._instanceId = ++Select._instanceId;
	}

	/**
	 * An object representing component dependencies with their respective classes.
	 * Each property in the object maps a custom component name (as a string key)
	 * to its corresponding class or constructor.
	 * @typedef {{[key: string]: Function}} Dependencies
	 * @property {Function} 'wje-button' Represents the Button component class.
	 * @property {Function} 'wje-popup' Represents the Popup component class.
	 * @property {Function} 'wje-icon' Represents the Icon component class.
	 * @property {Function} 'wje-label' Represents the Label component class.
	 * @property {Function} 'wje-chip' Represents the Chip component class.
	 * @property {Function} 'wje-input' Represents the Input component class.
	 * @property {Function} 'wje-option' Represents the Option component class.
	 * @property {Function} 'wje-checkbox' Represents the Checkbox component class.
	 */
	dependencies = {
		'wje-button': Button,
		'wje-popup': Popup,
		'wje-icon': Icon,
		'wje-label': Label,
		'wje-chip': Chip,
		'wje-input': Input,
		'wje-option': Option,
		'wje-options': Options,
		'wje-checkbox': Checkbox,
	};

	/**
	 * Sets the value for the form field. Converts the input value into a FormData object
	 * if it is not already an array, splitting by spaces if necessary, and sets the
	 * internal form value as well as the selected values.
	 * @param {string|Array} value The value to be set. Can be a string (which will be
	 * split into an array by spaces) or an array of values.
	 */
	set value(value) {
		const originalValue = value;
		const formData = new FormData();

		if (value) {
			let data = value;
			let dataString = value;

			if (!Array.isArray(data)) {
				data = data.split(' ');
			} else {
				dataString = data.join(' ');
			}

			data.forEach(v => {
				formData.append(this.name, v)
			});

			value = formData;

			this._value = data;

			this.setAttribute('value', dataString);
		} else {
			formData.delete(this.name);
			value = formData;
			this._value = [];
			this.removeAttribute('value');
		}
		this.internals.setFormValue(value);
	}

	/**
	 * Retrieves the current value.
	 * @returns {any} The value of the `_value` property.
	 */
	get value() {
		return this._value;
	}

	/**
	 * Sets the maximum number of options allowed.
	 * @param { number | object} value The value to set as the maximum number of options.
	 * If null, the 'max-options' attribute will be removed.
	 */
	set maxOptions(value) {
		if (value) {
			this.setAttribute('max-options', value);
		} else {
			this.removeAttribute('max-options');
		}
	}

	/**
	 * Retrieves the maximum number of options allowed.
	 * Parses the value of the 'max-options' attribute from the element and converts it to a number.
	 * If the attribute is not present or cannot be converted to a valid number, defaults to 1.
	 * @returns {number} The maximum number of options, or 0 if the attribute is not set or invalid.
	 */
	get maxOptions() {
		return +this.getAttribute('max-options') || 1;
	}

	/**
	 * @summary Setter for the defaultValue attribute.
	 * This method sets the 'value' attribute of the custom input element to the provided value.
	 * The 'value' attribute represents the default value of the input element.
	 * @param {string} value The value to set as the default value.
	 */
	set defaultValue(value) {
		this.setAttribute('value', value);
	}

	/**
	 * @summary Getter for the defaultValue attribute.
	 * This method retrieves the 'value' attribute of the custom input element.
	 * The 'value' attribute represents the default value of the input element.
	 * If the 'value' attribute is not set, it returns an empty string.
	 * @returns {string} The default value of the input element.
	 */
	get defaultValue() {
		return this.getAttribute('value') ?? '';
	}

	/**
	 * Sets or removes the `portaled` attribute on the select.
	 * Mirrors the dropdown API so popup content can be rendered in a portal root.
	 * @param {boolean|string} value Determines whether and where the popup should be portaled.
	 */
	set portaled(value) {
		if (value) {
			this.setAttribute('portaled', value);
		} else {
			this.removeAttribute('portaled');
		}
	}

	/**
	 * Getter for the `portaled` attribute value.
	 * @returns {string} The configured portal target or an empty string for the default body portal.
	 */
	get portaled() {
		return this.getAttribute('portaled') || '';
	}

	/**
	 * Checks whether popup content should be portaled.
	 * @returns {boolean} True when the `portaled` attribute is present.
	 */
	get isPortaled() {
		return this.hasAttribute('portaled');
	}

	/**
	 * Sets the trigger value.
	 * @param {string} value The trigger value to set.
	 */
	set trigger(value) {
		this.setAttribute('trigger', value);
	}

	/**
	 * Returns the trigger value.
	 * @returns {string} The trigger value.
	 */
	get trigger() {
		return this.getAttribute('trigger') || 'click';
	}

	/**
	 * Sets or removes the disabled state for the associated elements.
	 * @param {boolean} value A boolean indicating whether the elements should be disabled.
	 * If true, the disabled attribute is added to the elements. If false, the disabled attribute is removed.
	 */
	set disabled(value) {
		if (value) {
			this.setAttribute('disabled', '');

			this.input?.setAttribute('disabled', '');
			this.displayInput?.setAttribute('disabled', '');

			this.popup?.setAttribute('disabled', '');
		} else {
			this.removeAttribute('disabled');

			this.input?.removeAttribute('disabled');
			this.displayInput?.removeAttribute('disabled');

			this.popup?.removeAttribute('disabled');
		}
	}

	/**
	 * Retrieves the current state of the 'disabled' attribute.
	 * @returns {boolean} Returns true if the 'disabled' attribute is present, otherwise false.
	 */
	get disabled() {
		return this.hasAttribute('disabled');
	}

	/**
	 * Sets the readonly state of the element. When set to true,
	 * the element and its associated inputs are marked as readonly or disabled.
	 * When set to false, the readonly and disabled attributes are removed,
	 * allowing user interaction.
	 * @param {boolean} value A boolean value indicating whether to set the
	 * element and its associated inputs to readonly (true) or not (false).
	 */
	set readonly(value) {
		if (value) {
			this.setAttribute('readonly', '');

			// inputs nemusia existovať ešte pred draw()
			this.input?.setAttribute('readonly', '');
			this.displayInput?.setAttribute('readonly', '');

			// popup môže existovať, ak to toggle-uješ po renderi
			this.popup?.setAttribute('disabled', '');
		} else {
			this.removeAttribute('readonly');

			this.input?.removeAttribute('readonly');
			this.displayInput?.removeAttribute('readonly');

			this.popup?.removeAttribute('disabled');
		}
	}

	/**
	 * Checks if the 'readonly' attribute is present on the element.
	 * @returns {boolean} Returns true if the 'readonly' attribute is set, otherwise false.
	 */
	get readonly() {
		return this.hasAttribute('readonly');
	}

	/**
	 * Sets the maximum height value for the element.
	 * If a value is provided, it sets the 'max-height' attribute on the element.
	 * If no value is provided, it removes the 'max-height' attribute from the element.
	 * @param {string|null} value The maximum height to be set. If null or undefined, the attribute is removed.
	 */
	set maxHeight(value) {
		if (value) {
			this.setAttribute('max-height', value);
		} else {
			this.removeAttribute('max-height');
		}
	}

	/**
	 * Retrieves the maximum height value, which is determined by the 'max-height' attribute.
	 * If the attribute is not set, a default value of '200px' is returned.
	 * @returns {string} The maximum height value as a string.
	 */
	get maxHeight() {
		return this.getAttribute('max-height') || 'auto';
	}

	/**
	 * Sets the offset attribute for the element.
	 * @param {string} value The value to assign to the offset attribute.
	 */
	set offset(value) {
		this.setAttribute('offset', value);
	}

	/**
	 * Gets the value of the offset attribute of the current element.
	 * If the offset attribute is not present, returns a default value of '0'.
	 * @returns {string} The value of the offset attribute or the default value '0'.
	 */
	get offset() {
		return this.getAttribute('offset') || '5';
	}

	/**
	 * Sets the selected options for the object.
	 * @param {Array|object} value The new value for the selected options. It can be an array or object containing the selected options.
	 */
	set selectedOptions(value) {
		this._selectedOptions = value;
	}

	/**
	 * Retrieves the selected options.
	 * @returns {Array} An array containing the currently selected options. If no options are selected, an empty array is returned.
	 */
	get selectedOptions() {
		return this._selectedOptions || [];
	}

	/**
	 * Sets the `lazy` attribute on the element. If the provided value is truthy, the `lazy` attribute is added. If the value is falsy, the `lazy` attribute is removed.
	 * @param {boolean} value A boolean value indicating whether to add or remove the `lazy` attribute. If `true`, the attribute is added; if `false`, it is removed.
	 */
	set lazy(value) {
		if (value) {
			this.setAttribute('lazy', '');
		} else {
			this.removeAttribute('lazy');
		}
	}

	/**
	 * Getter for the 'lazy' property.
	 * @returns {boolean} Returns true if the 'lazy' attribute is present on the element, otherwise false.
	 */
	get lazy() {
		return this.hasAttribute('lazy');
	}

	/**
	 * Sets or removes the 'no-size' attribute on an element.
	 * @param {boolean} value A boolean indicating whether to add or remove the 'no-size' attribute. If true, the attribute is added; if false, the attribute is removed.
	 */
	set noSize(value) {
		if (value) {
			this.setAttribute('no-size', '');
		} else {
			this.removeAttribute('no-size');
		}
	}

	/**
	 * Gets the value of the 'no-size' attribute for the element.
	 * @returns {boolean} True if the 'no-size' attribute is present, otherwise false.
	 */
	get noSize() {
		return this.hasAttribute('no-size');
	}

	/**
	 * Getter for the customErrorDisplay attribute.
	 * @returns {boolean} Whether the attribute is present.
	 */
	get customErrorDisplay() {
		return this.hasAttribute('custom-error-display');
	}

	/**
	 * Retrieves the complete list of options available for the component.
	 * The options are determined by combining elements from various sources, including loaded options, added options, and HTML-sourced options.
	 * If a `wje-options` element is present within the component, its loaded options are included in the merged list.
	 * In the absence of a `wje-options` element, duplicates among the added and HTML options are removed, retaining their order.
	 * @returns {Array<object>} An array containing all the available options, combining the loaded, added, and HTML-based options, with duplicates removed where applicable.
	 */
	get options() {
		if (this.querySelector('wje-options')) {
			const allOptions = [...this.querySelector('wje-options').loadedOptions, ...this.#addedOptions, ...this.#htmlOptions]

			return allOptions
		} else {
			const allOptions = [...this.#addedOptions, ...this.#htmlOptions]

			return Array.from(
				new Map(allOptions.reverse().map(obj => [obj.value, obj])).values()
			).reverse();
		}
	}

	className = 'Select';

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
		return ['active', 'disabled', 'readonly', 'portaled'];
	}

	/**
	 * Sets up the attributes for the component.
	 */
	setupAttributes() {
		this.isShadowRoot = 'open';
		this.syncAria();
	}

	beforeDraw() {
		this.#stopWatchingDialog?.();
		if (this.hasAttribute('value')) {
			// If a value attribute is explicitly provided, respect it.
			this.value = this.getAttribute('value');
		} else {
			// No explicit value – derive initial value from currently selected options.
			const selectedOptions = this.#getSelectedOptions();

			if (selectedOptions.length > 0) {
				const values = selectedOptions.map((opt) => opt.value);
				this.value = this.hasAttribute('multiple') ? values : values[0];
			}
		}
		this.#defaultValues ??= [...this.value];
	}

	/**
	 * Restores the original options and their individual form values silently.
	 */
	formResetCallback() {
		this.invalid = false;
		this.pristine = true;
		if (!this.input) return;

		this.getAllOptions().forEach((option) => {
			option.selected = this.#defaultValues.includes(option.value);
		});
		this.selectedOptions = this.#getSelectedOptions();
		this.selections(true);
		this.validate();
	}

	/**
	 * Draws the component for the select.
	 * @returns {DocumentFragment}
	 */
	draw() {
		let fragment = document.createDocumentFragment();

		this.classList.add('wje-placement', this.placement ? 'wje-' + this.placement : 'wje-start');

		// zakladny obalovac
		let native = document.createElement('div');
		native.setAttribute('part', 'native');
		native.classList.add('native-select', this.variant || 'default');

		// wrapper pre label a inputWrapper
		let wrapper = document.createElement('div');
		wrapper.classList.add('wrapper');
		wrapper.setAttribute('slot', 'anchor');

		// label
		let label = document.createElement('label');
		label.setAttribute('part', 'label');
		label.innerText = this.label || '';

		// obalovac pre input
		let inputWrapper = document.createElement('div');
		inputWrapper.setAttribute('part', 'input-wrapper');
		inputWrapper.classList.add('input-wrapper');

		let slotStart = document.createElement('div');
		slotStart.classList.add('slot-start');

		let input = document.createElement('input');
		input.setAttribute('type', 'text');
		input.value = this.value.join(' ').trim();
		input.classList.add('input-hidden');

		let display = document.createElement('input');
		display.setAttribute('type', 'text');
		display.setAttribute('part', 'input');
		display.setAttribute('autocomplete', 'off');
		display.setAttribute('readonly', '');
		display.setAttribute('placeholder', this.placeholder || '');
		display.classList.add('display-input');

		let displayWrapper = document.createElement('span');
		displayWrapper.classList.add('display-wrapper');

		let displayText = document.createElement('span');
		displayText.setAttribute('part', 'input selected-text');
		displayText.classList.add('display-text');
		displayText.dataset.placeholder = this.placeholder || '';
		displayText.toggleAttribute('data-placeholder-visible', Boolean(this.placeholder));
		displayText.setAttribute('aria-hidden', 'true');
		displayWrapper.append(display, displayText);

		if (this.required) {
			input.setAttribute('required', '');
			display.setAttribute('required', '');
		}

		// Apply initial disabled/readonly state during first render
		if (this.disabled) {
			input.setAttribute('disabled', '');
			display.setAttribute('disabled', '');
		}

		if (this.readonly) {
			input.setAttribute('readonly', '');
			display.setAttribute('readonly', '');
		}

		let slotEnd = document.createElement('div');
		slotEnd.classList.add('slot-end');

		const statusIcon = document.createElement('slot');
		statusIcon.name = 'status-icon';
		const trailing = document.createElement('div');
		trailing.classList.add('trailing');
		trailing.append(slotEnd, statusIcon);

		let arrow = document.createElement('wje-icon');
		arrow.setAttribute('name', 'chevron-down');
		arrow.setAttribute('slot', 'arrow');

		let chips = document.createElement('div');
		chips.classList.add('chips');
		chips.innerText = this.placeholder || '';

		// obalovac pre option a find
		let optionsWrapper = document.createElement('div');
		optionsWrapper.setAttribute('part', 'options-wrapper');
		optionsWrapper.classList.add('options-wrapper');
		optionsWrapper.style.setProperty('height', this.maxHeight);

		let list = document.createElement('div');
		list.classList.add('list');
		this._ariaListId = this.id ? `${this.id}-listbox` : `wje-select-${this._instanceId}-listbox`;
		list.id = this._ariaListId;
		list.setAttribute('role', 'listbox');
		if (this.hasAttribute('multiple')) list.setAttribute('aria-multiselectable', 'true');

		let slot = document.createElement('slot');

		let emptyState = document.createElement('div');
		emptyState.setAttribute('part', 'empty');
		emptyState.setAttribute('role', 'option');
		emptyState.setAttribute('aria-disabled', 'true');
		emptyState.setAttribute('aria-selected', 'false');
		emptyState.classList.add('empty');
		emptyState.hidden = true;
		emptyState.textContent = this.localizer.translate('wj.select.empty');

		let clear = document.createElement('wje-button');
		clear.setAttribute('fill', 'link');
		clear.setAttribute('part', 'clear');
		clear.setAttribute('stop-propagation', '');

		let clearIcon = document.createElement('wje-icon');
		clearIcon.setAttribute('name', 'x');

		let error = document.createElement('div');
		error.setAttribute('slot', 'error');

		let errorSlot = document.createElement('slot');
		errorSlot.setAttribute('name', 'error');

		const optionsElement = this.querySelector('wje-options');
		const hasRemoteOptions = optionsElement instanceof HTMLElement;

		if (hasRemoteOptions) {
			this.#isRemoteOptionsLoading = !this.#remoteOptionsLoaded;
		} else {
			this.#remoteOptionsLoaded = false;
			this.#isRemoteOptionsLoading = false;
		}

		// vytvorime popup
		let popup = document.createElement('wje-popup');
		popup.setAttribute('placement', 'bottom-start');
		if (!this.noSize) {
			popup.setAttribute('size', '');
			popup.contentAwareSize = true;
			popup.style.setProperty('--wje-popup-loader-inset', 'var(--wje-select-options-border-width, 1px)');
		}
		popup.setAttribute('part', 'popup');
		popup.setAttribute('offset', this.offset);
		if (this.isPortaled) {
			popup.setAttribute('portal', this.portaled);
		}

		if ((this.lazy && !this._wasOppened) || (hasRemoteOptions && !this.#remoteOptionsLoaded)) {
			popup.setAttribute('loader', '');
		} else {
			popup.removeAttribute('loader');
		}

		if (this.disabled) {
			popup.setAttribute('disabled', '');
		} else {
			popup.removeAttribute('disabled');
		}

		if (this.variant === 'standard') {
			if (this.hasAttribute('label')) native.appendChild(label);
		} else {
			wrapper.appendChild(label);
		}

		inputWrapper.append(slotStart);
		inputWrapper.append(displayWrapper);
		inputWrapper.append(input);

		clear.append(clearIcon);

		if (this.hasAttribute('multiple')) inputWrapper.append(chips);

		if (this.hasAttribute('clearable')) inputWrapper.append(clear);

		inputWrapper.append(trailing, arrow);

		list.append(slot, emptyState);

		if (this.hasAttribute('find')) {
			let find = document.createElement('wje-input');
			find.setAttribute('variant', 'standard');
			find.setAttribute('placeholder', 'Hľadať');
			find.setAttribute('part', 'find');
			find.clearable = true;
			find.classList.add('find');

			optionsWrapper.append(find);

			this.findEl = find;
		}

		let slotFooter = document.createElement('slot');
		slotFooter.setAttribute('name', 'footer');
		const footer = document.createElement('div');
		footer.append(slotFooter);

		// APPEND
		optionsWrapper.append(list, footer);

		wrapper.append(inputWrapper);

		popup.append(wrapper);
		popup.append(optionsWrapper);

		if (this.trigger === 'click') popup.setAttribute('manual', '');

		this.append(error);

		native.append(popup);
		native.append(errorSlot);

		fragment.appendChild(native);

		this.native = native;
		this.popup = popup;
		this.labelElement = label;
		this.slotStart = slotStart;
		this.slotEnd = slotEnd;
		this.input = input;
		this.displayInput = display;
		this.displayText = displayText;
		this.chips = chips;
		this.clear = clear;
		this.list = list;
		this.emptyState = emptyState;
		this.slotFooter = slotFooter;

		this.#labelInputs();
		this.syncAria();
		return fragment;
	}

	/**
	 * Executes post-render logic for the custom element.
	 * This includes validation, event listener registration, managing custom attributes, and
	 * handling options initialization for the component.
	 * @returns {void} This method does not return any value.
	 */
	afterDraw() {
		document.addEventListener('mousedown', this.#onMenuItemClickCapture, true);

		this.validate();

		if (this.hasAttribute('invalid')) {
			this.showInvalidMessage();
		}
		this.syncAria();

		this.getAllOptions()?.forEach((option) => {
			option.ownerSelect = this;
			this.optionCheckSlot(option);
		});

		event.addListener(this.popup, 'wje-router:rebind', null, this.#syncPortalStyles);
		event.addListener(this.popup, 'wje-portal:restored', null, this.#restorePortaledContent);
		this.#watchDialogWheel();

		this.selectedOptions = this.#getSelectedOptions();
		this.selectOptions(this.value, true);

		if (this.lazy) {
			event.addListener(this.popup, 'wje-popup:show', null, (e) => {
				if (this._wasOppened) return;
				this._wasOppened = true;

				const optionsElement = this.querySelector('wje-options');
				optionsElement.setAttribute('lazy', '');
				optionsElement.setAttribute('attached', '');
			});
		}

		event.addListener(this.popup, 'wje-popup:aftershow', null, () => {
			const assignedElements = this.slotFooter.assignedElements();

			if (assignedElements.length > 0) {
				const el = assignedElements[0];
				const rect = el.getBoundingClientRect();
				let totalHeight = 0;

				if(this.hasAttribute('find')) {
					let style = getComputedStyle(this.findEl);

					let height = this.findEl.offsetHeight;
					let marginTop = parseFloat(style.marginTop);
					let marginBottom = parseFloat(style.marginBottom);

					totalHeight = height + marginTop + marginBottom;
				}

				let subtractHeight = rect.height + totalHeight;

				this.list.style.height = `calc(100% - ${subtractHeight}px)`;
			}

			this.#focusFindInput();
		});

		this.#htmlOptions = Array.from(this.querySelectorAll(':scope > wje-option')).map((option) => {
			return {
				value: option.value,
				text: option.textContent.trim(),
			};
		})

		this.input.addEventListener('focus', (e) => {
			this.labelElement?.classList.add('fade');
			this.native.classList.add('focused');
		});

		this.input.addEventListener('blur', (e) => {
			this.native.classList.remove('focused');
			if (!e.target.value) this.labelElement?.classList.remove('fade');
		});

		this.input.addEventListener('input', (e) => {
			this.propagateValidation();
		});

		this.addEventListener('wje-option:change', this.optionChange);
		event.addListener(this.popup, 'wje-popup:show', null, this.#syncPopupState);
		event.addListener(this.popup, 'wje-popup:hide', null, this.#syncPopupState);

		this.addEventListener('invalid', (e) => {
			this.invalid = true;
			this.pristine = false;

			this.showInvalidMessage();

			if (this.customErrorDisplay) {
				e.preventDefault();
			}
		});

		this.clear?.addEventListener('wje-button:click', (e) => {
			if (this.readonly || this.disabled) return;
			e.preventDefault();
			e.stopPropagation();
			this.clearSelections();
		});

		this.list.addEventListener('wje-options:load', this.#handleOptionsLoad);
		this.list.addEventListener('scroll', this.#handlePortalScroll, { passive: true });
		this.addEventListener('wje-options:load', this.#handleOptionsLoad);

		// skontrolujeme ci ma select atribut find
		if (this.hasAttribute('find') && this.findEl instanceof HTMLElement) {
			event.addListener(this.findEl, 'keyup', '', this.#applySearchFilter);
			event.addListener(this.findEl, 'wje-input:clear', '', this.#applySearchFilter);
		}

		this.#updateEmptyState();
	}

	/**
	 * Handles the change event for an option element within a select-like component.
	 * This method processes user interactions with options and updates the state of the component,
	 * including selection management, validation, and UI updates. Behavior differs based on
	 * whether the component supports multiple selections.
	 * Key functionality:
	 * - Prevents the default behavior, event propagation, and immediate propagation of the event.
	 * - Retrieves all options within the component.
	 * - If the component doesn't support multiple selection:
	 *   - Marks only the clicked option as selected and deselects others.
	 *   - Hides the option popup.
	 * - If the component supports multiple selection:
	 *   - Processes the clicked option without deselecting others.
	 * - Updates the selected options and triggers validation.
	 * - Marks the form state as non-pristine.
	 * - Propagates the validation state to other relevant parts of the component or system.
	 * @param {Event} e The event object representing the option change interaction.
	 */
	optionChange = (e) => {
		e.preventDefault();
		e.stopPropagation();
		e.stopImmediatePropagation();

		if (this.readonly || this.disabled) return;

		let allOptions = this.getAllOptions();

		if (!this.hasAttribute('multiple')) {
			allOptions.forEach((option) => {
				if (option.value === e.target.value) {
					this.processClickedOption(option);
				} else {
					option.selected = false;
				}
			});
			this.popup.hide(false);
		} else {
			this.processClickedOption(e.target, true);
		}

		this.selections();

		this.validate(this.selectedOptions);

		this.pristine = false;
		this.propagateValidation();
	}

	/**
	 * Handles the logic for processing the selection state of a clicked option element.
	 * @function processClickedOption
	 * @param {Element} option The option element that is clicked.
	 * @param {boolean} [multiple] A Boolean indicating whether multiple options can be selected. Defaults to false.
	 * Changes the selected state of the passed option and updates the selected options list.
	 * Checks if the option already has a "selected" attribute, toggles its state,
	 * and updates the internal selected options.
	 */
	processClickedOption = (option, multiple = false) => {
		const isSelected = option.hasAttribute('selected');
		option.selected = !isSelected;

		this.selectedOptions = this.#getSelectedOptions(multiple ? this.selectedOptions : []);
		this.syncAria();
	}

	/**
	 * Returns all the options as HTML.
	 * @returns {NodeList} The options as HTML.
	 */
	getAllOptions() {
		const localOptions = Array.from(this.querySelectorAll('wje-option'));
		const portaledOptions = this.#portaledOptionRecords.map(({ option }) => option);

		return Array.from(new Set([...localOptions, ...portaledOptions]));
	}

	/**
	 * Handles changes in the selection for a component, updating internal values, input fields,
	 * and visual presentation (like chips or slots) as per the given selection options.
	 * @param {Array|null} options The collection of selected option elements. If null, no options are selected.
	 * @param {number} length The total number of selected options.
	 * @returns {void}
	 */
	selectionChanged(options = null, length = 0) {
		if (this.hasAttribute('multiple')) {
			this.value = options.map((el) => el.value).reverse();
			this.input.value = this.value.map(a => a).join(" ").trim();

			if (this.placeholder && length === 0) {
				this.chips.textContent = this.placeholder;
			} else {
				if (options !== null) Array.from(options).slice(0, +this.maxOptions).forEach(option => this.chips.appendChild(this.getChip(option)));
				if (this.counterEl instanceof HTMLElement || !this.maxOptions || length > +this.maxOptions) {
					this.counter();
				}
			}

			this.getAllOptions().forEach((o) => this.#syncOptionCheckbox(o));
		} else {
			const option = options?.at(0);

			this.value = options?.map((el) => el.value)?.at(0) || '';
			this.input.value = this.value[0] || '';
			const displayValue = options[0]?.textContent?.trim() || '';
			this.displayInput.value = displayValue;
			this.displayText.textContent = displayValue;
			this.displayText.toggleAttribute('data-placeholder-visible', !displayValue && Boolean(this.placeholder));

			this.slotStart.replaceChildren();
			this.slotEnd.replaceChildren();

			if (option && option instanceof HTMLElement) {
				let optionSlotStart = option?.querySelector('wje-option > [slot=start]');
				if (optionSlotStart) {
					setTimeout(() => {
						this.slotStart.append(optionSlotStart.cloneNode(true));
					},0)
				}

				let optionSlotEnd = option?.querySelector('wje-option > [slot=end]');

				if (optionSlotEnd && optionSlotEnd instanceof HTMLElement && optionSlotEnd.tagName !== 'WJE-DROPDOWN' && optionSlotEnd.tagName !== 'WJE-BUTTON') {
					setTimeout(() => {
						this.slotEnd.append(optionSlotEnd.cloneNode(true));
					},0)
				}
			}
		}
		this.syncAria();
	}

	/**
	 * Handles the logic for updating selections based on the current selected options,
	 * updating chips content, and dispatching change events if necessary.
	 * @param {boolean} [silence] If true, suppresses the dispatch of a custom change event.
	 * @returns {void} This method does not return a value.
	 */
	selections(silence = false) {
		if (this.selectedOptions.length >= +this.maxOptions) {
			this.counterEl = null;
		}

		if (this.chips) {
			this.chips.replaceChildren();
		}

		if (this.selectedOptions.length > 0) {
			this.selectionChanged(this.selectedOptions, this.selectedOptions.length);
		} else {
			this.selectionChanged(this.selectedOptions);
		}

		if (silence) return;
		event.dispatchCustomEvent(this, 'wje-select:change');
	}

	/**
	 * Updates the counter element to reflect the current state of selected values relative to the maximum allowed options.
	 * If the maximum options are selected, the counter element is removed. If it does not already exist and needs to be displayed, it is created.
	 * @returns {void} Does not return a value.
	 */
	counter() {
		// zmazanie counter (span)
		if (this.counterEl && this.value.length === +this.maxOptions) {
			this.counterEl.remove();
			this.counterEl = null;
			return;
		}

		// ak counter nie je, tak ho vytvorime
		if (!this.counterEl) {
			this.counterEl = document.createElement('span');
			this.counterEl.classList.add('counter');

			this.chips.appendChild(this.counterEl);
		}

		// nastavime hodnotu counter
		this.counterEl.innerText = `+${this.value.length - +this.maxOptions}`;
	}

	/**
	 * Creates and returns a chip element with specified properties and a label.
	 * @param {object} option The configuration object for the chip. Typically includes properties such as value and textContent to set up the chip's label and data.
	 * @returns {HTMLElement} The newly created chip element with a label and default properties.
	 */
	getChip(option) {
		let chip = document.createElement('wje-chip');
		chip.size = 'small';
		chip.removable = !this.readonly;
		chip.round = true;
		chip.addEventListener('wje:chip-remove', this.removeChip);
		chip.option = option;

		let label = document.createElement('wje-label');
		label.innerText = this.#htmlSelectedItem(option.value) // option.textContent.trim();

		chip.appendChild(label);

		return chip;
	}

	/**
	 * Handles the removal of a chip element from the DOM and updates the related state.
	 * @param {Event} e The event object triggered by the chip removal action.
	 * The target of the event is expected to be the chip element itself.
	 */
	removeChip = (e) => {
		e.target.parentNode.removeChild(e.target);
		this.processClickedOption(e.target.option, true);
		this.selections();
	};

	/**
	 * Generates an HTML option element based on the provided item and mapping.
	 * @param {object} item The item to generate the option for.
	 * @param {object} [map] The mapping object that specifies the properties of the item to use for the option's value and text.
	 * @param {string} [map.value] The property of the item to use for the option's value.
	 * @param {string} [map.text] The property of the item to use for the option's text.
	 * @returns {HTMLElement} The generated HTML option element.
	 */
	htmlOption(item, map = { value: 'value', text: 'text' }) {
		let option = document.createElement('wje-option');

		const value = optionField(item, map.value);
		const text = optionField(item, map.text);
		option.setAttribute('value', value ?? '');
		option.innerText = text ?? '';

		this.#addedOptions.push({ [map.value]: value, [map.text]: text });
		return option;
	}

	/**
	 * Returns the provided item.
	 * @param {any} item The item to be returned.
	 * @returns {any} The same item that was passed as input.
	 */
	htmlSelectedItem(item) {
		return item;
	}

	/**
	 * Adds a new option to the component.
	 * @param {object} optionData The data used to create the new option.
	 * @param {boolean} [silent] Whether the addition should trigger events or not.
	 * @param {object} [map] Mapping of keys to identify value and text in the optionData.
	 * @param {string} [map.value] The key in optionData that represents the value of the option.
	 * @param {string} [map.text] The key in optionData that represents the text of the option.
	 * @returns {void}
	 */
	addOption(optionData, silent = false, map = { value: 'value', text: 'text' }) {
		if (!optionData) return;

		const optionsElement = this.querySelector('wje-options');
		if (optionsElement) {
			optionsElement.addOption(optionData, silent, map);
			this.#updateEmptyState();
			return;
		}
		let option = this.htmlOption(optionData, map);
		this.appendChild(option);
		this.#updateEmptyState();
	}

	/**
	 * Adds one or more options to a collection. If the input is an array, it adds each option within the array.
	 * Otherwise, it adds a single option.
	 * @param {Array | object} optionsData The data representing the options to be added. It can be a single object or an array of objects.
	 * @param {boolean} [silent] Optional flag to determine if events or notifications should be suppressed while adding options.
	 * @param {object} [map] An optional mapping object specifying how to map data properties to value and text for the options.
	 * @param {string} [map.value] The property in the optionsData that represents the value of the option.
	 * @param {string} [map.text] The property in the optionsData that represents the text of the option.
	 * @returns {void}
	 */
	addOptions(optionsData, silent = false, map = { value: 'value', text: 'text' }) {
		if (!Array.isArray(optionsData)) {
			this.addOption(optionsData, silent, map);
		} else {
			optionsData.forEach((item) => {
				this.addOption(item, silent, map);
			});
		}
	}

	/**
	 * Selects an option from the available options within the component.
	 * @param {string} value The value of the option to be selected.
	 * @param {boolean} [silent] Determines whether the selection should trigger notification or updates. Defaults to false.
	 * @returns {void} Does not return a value.
	 */
	selectOption(value, silent = false) {
		if (!value) return;

		const option = this.querySelector(`wje-option[value="${value}"]`);
		if (!option) return;

		if (silent) {
			if (!option.hasAttribute('selected')) {
				option.selected = true;
			}
			this.selectedOptions = this.#getSelectedOptions(
				this.hasAttribute('multiple') ? this.selectedOptions : []
			);
		} else {
			this.processClickedOption(option, this.hasAttribute('multiple'));
		}

		if (this.drawingStatus > this.drawingStatuses.START) {
			this.selections(silent);
		}
	}

	/**
	 * Selects multiple options based on the provided values. If a single value is provided, it selects that option.
	 * If an array of values is provided, it iterates through the array and selects each option.
	 * @param {any|any[]} values A single value or an array of values to be selected.
	 * @param {boolean} [silent] Determines whether the selection action should occur silently without triggering other side effects or events.
	 * @returns {void} This method does not return a value.
	 */
	selectOptions(values, silent = false) {
		if (!Array.isArray(values)) {
			this.selectOption(values, silent);
		} else {
			values.forEach((value) => {
				this.selectOption(value, silent);
			});
		}
	}

	/**
	 * Clones and appends an icon with the "check" slot to the specified option element.
	 * If the option already contains a custom element with slot="check" (e.g. <wje-status slot="check">),
	 * it is left untouched and no template icon is added.
	 * @param {HTMLElement} option The target HTML element to which the cloned "check" icon will be appended.
	 * @returns {void} This method does not return a value, but it modifies the DOM by appending a cloned "check" icon to the provided option element.
	 */
	optionCheckSlot(option) {
		let existingCheckSlot = option.querySelector('[slot="check"]');

		if (existingCheckSlot && existingCheckSlot.tagName !== 'WJE-CHECKBOX') {
			return;
		}

		if (existingCheckSlot && existingCheckSlot.tagName === 'WJE-CHECKBOX') {
			const isSelectedExisting = option.hasAttribute('selected');

			// zosúladenie stavu
			existingCheckSlot.checked = isSelectedExisting;
			if (isSelectedExisting) {
				existingCheckSlot.setAttribute('checked', '');
			} else {
				existingCheckSlot.removeAttribute('checked');
			}

			return;
		}

		let icon = this.querySelector('template')?.content.querySelector('[slot="check"]');
		if (!icon) {
			console.warn('Icon with slot "check" was not found.');
			return;
		}

		let iconClone = icon.cloneNode(true);

		option.append(iconClone);
	}

	/**
	 * Clears all selected options and resets selections.
	 * The method ensures that all options are deselected, updates the internal state, validates the selections,
	 * propagates the validation status, and indicates invalid state if necessary.
	 * @returns {void} No value is returned by this method.
	 */
	clearSelections() {
		this.selectedOptions = [];

		this.getAllOptions().forEach((option) => {
			option.selected = false;
		});
		this.selections();

		this.validate();
		this.propagateValidation();

		if (this.hasAttribute('invalid')) {
			this.showInvalidMessage();
		}
	}

	/**
	 * Processes the given item and retrieves the corresponding value from the selected options.
	 * @param {string} item The key to search for in the selected options.
	 * @returns {string} The text content associated with the selected item, or an empty string if not found.
	 */
	#htmlSelectedItem(item) {
		const keyValue = "value"
		const textValue = "textContent";

		const value = this.selectedOptions.find((option) => option[keyValue] === item)?.[textValue] ?? "";

		return this.htmlSelectedItem(value);
	}

	/**
	 * Retrieves the selected options while retaining selections that are temporarily absent from the rendered list.
	 * Lazy search and pagination replace option elements, so the currently rendered DOM cannot be the sole source of
	 * truth for a multiple selection. Rendered options override retained options with the same value, including when
	 * a rendered option has been explicitly deselected.
	 * @param {Array<Element>} [retainedOptions] Previously selected option elements that may no longer be rendered.
	 * @returns {Array<Element>} An array of selected option elements, deduplicated by value.
	 */
	#getSelectedOptions(retainedOptions = []) {
		const renderedOptions = this.getAllOptions();
		const renderedValues = new Set(renderedOptions.map((option) => option.value));
		const selectedByValue = new Map(
			renderedOptions
				.filter((option) => option.hasAttribute('selected'))
				.map((option) => [option.value, option])
		);

		retainedOptions.forEach((option) => {
			if (option?.hasAttribute('selected') && !renderedValues.has(option.value)) {
				selectedByValue.set(option.value, option);
			}
		});

		return Array.from(selectedByValue.values());
	}

	/**
	 * Determines whether the select currently contains at least one visible option.
	 * @returns {boolean} Returns true when at least one option is visible, otherwise false.
	 */
	#hasVisibleOptions() {
		return Array.from(this.getAllOptions()).some((option) => {
			if (option.hidden || option.hasAttribute('hidden')) {
				return false;
			}

			return getComputedStyle(option).display !== 'none';
		});
	}

	/**
	 * Toggles the empty state message based on whether any visible options are available.
	 * @returns {void} Does not return a value.
	 */
	#updateEmptyState() {
		if (!(this.emptyState instanceof HTMLElement)) return;

		if (this.#isRemoteOptionsLoading) {
			this.emptyState.hidden = true;
			return;
		}

		this.emptyState.hidden = this.#hasVisibleOptions();
	}

	/**
	 * Filters option elements based on the search input value.
	 * This function applies a search filter to a list of options. If a `wj-options` element exists and has
	 * the `lazy` attribute, the search value is passed to the `wj-options` element, enabling infinite scroll
	 * functionality to handle the filtering. If the `lazy` attribute is not present, it performs a local
	 * search to show or hide options depending on whether their text content matches the search input.
	 * @param {Event} e The input event containing the search input value from the user.
	 */
	#applySearchFilter = (e) => {
		// contains wj-options element with options
		const optionsElement = this.querySelector('wje-options');

		if (optionsElement && optionsElement.hasAttribute('lazy')) {
			// pass search value to wj-options element and infinite scroll will handle the rest
			optionsElement.setAttribute('search', e.target.value);
		} else {
			let value = e.target.value.trim().toLowerCase();

			this.getAllOptions().forEach((option) => {
				if (option.textContent.trim().toLowerCase().includes(value)) {
					option.style.display = 'block';
				} else {
					option.style.display = 'none';
				}
			});

			this.#updateEmptyState();
		}
	}

	/**
	 * In a portal the visible list scrolls instead of the original infinite scroll.
	 * Let the source handle the threshold and pending request for the next page.
	 * @param {Event} e Native scroll event from the options list.
	 */
	#handlePortalScroll = (e) => {
		const list = e.currentTarget;
		if (list.scrollTop <= 0 || !this.popup.hasAttribute('active') || !this.popup._portalContainer?.contains(list)) return;

		const scroll = this.querySelector('wje-options[lazy]')?.infiniteScroll;
		if (scroll && scroll.currentPage + 1 < scroll.totalPages) scroll.onScroll(e);
	}

	/**
	 * Enable native wheel scrolling outside the modal's bounds in WebKit.
	 * Watch the actual open state since selecting an option calls hide(false)
	 * without emitting a popup hide event.
	 */
	#watchDialogWheel() {
		if (this.isPortaled && this.portaled !== 'dialog') return;
		const popup = this.popup;
		const dialog = popup.findDialog(this);
		if (!dialog) return;

		const onWheel = () => {
			// WebKit needs a non-passive listener on the dialog. Leave scrolling to the browser.
		};
		const sync = () => {
			if (popup.hasAttribute('active') && dialog.hasAttribute('open')) {
				dialog.addEventListener('wheel', onWheel, { passive: false });
			} else {
				dialog.removeEventListener('wheel', onWheel);
			}
		};
		const observer = new MutationObserver(sync);
		observer.observe(popup, { attributeFilter: ['active'] });
		observer.observe(dialog, { attributeFilter: ['open'] });
		sync();

		this.#stopWatchingDialog = () => {
			observer.disconnect();
			dialog.removeEventListener('wheel', onWheel);
			this.#stopWatchingDialog = null;
		};
	}

	#handleOptionsLoad = (e) => {
		this.#remoteOptionsLoaded = true;
		this.#isRemoteOptionsLoading = false;

		this.selectedOptions.forEach((option) => {
			this.getAllOptions().forEach((el) => {
				if (el.value === option.value) {
					el.selected = true;
				}
			});
		});

		// Ensure values from the value attribute are (re)selected after lazy-loaded pages
		const attrValue = this.getAttribute('value')?.split(' ') || [];

		attrValue.forEach(val => {
			const existingOption = Array.from(this.getAllOptions()).find(el => el.value === val);
			if (existingOption) {
				existingOption.selected = true;
			}
		});

		this.selectedOptions = this.#getSelectedOptions(this.selectedOptions);
		this.selections(true);
		this.#updateEmptyState();
		this.#syncOptionOwners();
		this.#portalOptions();

		if (!this.popup._portaled || !e.target.infiniteScroll?.currentPage) this.list.scrollTo(0, 0);
		event.dispatchCustomEvent(this.popup, 'wje-popup:content-ready'); // Notify that the content is ready
	}

	disconnectedCallback() {
		this.#stopWatchingDialog?.();
		this.#restorePortaledContent();
		document.removeEventListener('mousedown', this.#onMenuItemClickCapture, true);
	}

	/**
	 * The popup emits show and hide before updating its active attribute.
	 * @param {CustomEvent} e The popup visibility event.
	 */
	#syncPopupState = (e) => {
		if (e.target !== this.popup) return;
		this.setAriaState({ expanded: e.type === 'wje-popup:show' });
	};

	/**
	 * Name the validation and display inputs without forwarding label clicks
	 * through the popup anchor. External label IDs cannot resolve in shadow DOM.
	 */
	#labelInputs() {
		const explicitName = this.getAttribute('aria-label')?.trim();
		const labelText = this.labelElement.textContent.trim();
		const placeholder = this.getAttribute('placeholder')?.trim();
		const references = this.ariaLabelledByElements;
		const labels = references?.length ? references : this.internals.labels;

		this.internals.ariaLabel = labels?.length ? null : labelText || placeholder || null;
		for (const input of [this.input, this.displayInput]) {
			if (labels?.length && (references?.length || !explicitName) && 'ariaLabelledByElements' in input) {
				input.ariaLabelledByElements = Array.from(labels);
			} else if (!explicitName && labelText) {
				this.labelElement.id = `wje-select-${this._instanceId}-label`;
				input.setAttribute('aria-labelledby', this.labelElement.id);
			} else if (explicitName || placeholder) {
				input.setAttribute('aria-label', explicitName || placeholder);
			}
		}
	}

	/**
	 * Syncs ARIA attributes on the host element.
	 */
	syncAria() {
		const expanded = this.popup?.hasAttribute('active') || this.classList.contains('active');
		this.setAriaState({
			role: 'combobox',
			haspopup: 'listbox',
			expanded,
			controls: this._ariaListId,
			disabled: this.disabled,
			required: this.required,
			invalid: this.invalid || this.hasAttribute('invalid'),
		});
	}

	/**
	 * Prevent closing the parent <wje-select>'s popup when a nested <wje-dropdown>
	 * menu item is clicked. Closes only the dropdown that owns the clicked item.
	 * This captures the event at the document level (useCapture=true) so it can
	 * stop the global outside-click logic that would otherwise hide the select's popup.
	 */
	#onMenuItemClickCapture = (e) => {
		const target = (e.target);
		if (!target || !target.closest) return;

		const menuItem = target.closest('wje-menu-item');
		if (!menuItem) return;

		const dropdown = target.closest('wje-dropdown');
		if (dropdown && typeof dropdown.hide === 'function') {
			dropdown.hide();
		}

		e.stopPropagation();
	}

	#syncPortalStyles = (e) => {
		const container = e.detail?.container;

		if (!(container instanceof HTMLElement) || container !== this.popup._portalContainer) return;

		container.setAttribute('data-wje-select-portal', '');
		this.addEventListener('wje-infinite-scroll:start', this.#prunePortaledOptions, true);
		this.#copyPortalCustomProperties(container);
		for (const footer of this.querySelectorAll(':scope > [slot="footer"]')) {
			const placeholder = document.createComment('wje-select-portaled-footer');
			footer.replaceWith(placeholder);
			this.#portaledFooterRecords.push({ footer, placeholder, parent: this.slotFooter.parentElement });
			this.slotFooter.before(footer);
		}
		this.#portalOptions(container);

		if (container.querySelector('style[data-wje-select-portal-style]')) return;

		const style = document.createElement('style');
		style.setAttribute('data-wje-select-portal-style', '');
		style.textContent = Select.portalStyles;

		container.prepend(style);
	}

	#copyPortalCustomProperties(container) {
		const style = getComputedStyle(this);

		for (let i = 0; i < style.length; i++) {
			const prop = style[i];

			if (prop.startsWith('--')) {
				container.style.setProperty(prop, style.getPropertyValue(prop));
			}
		}
	}

	#syncOptionOwners() {
		this.getAllOptions().forEach((option) => {
			option.ownerSelect = this;
		});
	}

	#portalOptions(container = this.popup?._portalContainer) {
		if (!(container instanceof HTMLElement)) return;

		const list = container.querySelector('.list');
		if (!(list instanceof HTMLElement)) return;

		const options = this.getAllOptions();

		options.forEach((option) => {
			if (this.#portaledOptionRecords.some((record) => record.option === option)) return;
			if (!option.parentNode) return;

			const placeholder = document.createComment('wje-select-portaled-option');
			option.parentNode.insertBefore(placeholder, option);

			option.ownerSelect = this;
			option.setAttribute('data-wje-select-portaled-option', '');
			option.addEventListener('wje-option:change', this.optionChange);

			this.#portaledOptionRecords.push({ option, placeholder, parent: list });
			list.insertBefore(option, this.emptyState);
		});
	}

	/**
	 * A new lazy search clears the source list. A placeholder may still have a
	 * detached wrapper as its parent, so check that it belongs to this select.
	 * Keep previous pages and static options while their source positions exist.
	 */
	#prunePortaledOptions = () => {
		if (!this.#portaledOptionRecords.length) return;

		this.#portaledOptionRecords = this.#portaledOptionRecords.filter((record) => {
			if (this.contains(record.placeholder) && record.option.parentNode === record.parent) return true;
			this.#releasePortaledOption(record);
			return false;
		});
	}

	/**
	 * Restore a live row or discard it if its source was cleared during a search.
	 * @param {{option: HTMLElement, placeholder: Comment, parent: HTMLElement}} record
	 * The option, its source position and the portal list that received it before any redraw.
	 */
	#releasePortaledOption({ option, placeholder, parent }) {
		option.removeEventListener('wje-option:change', this.optionChange);
		option.removeAttribute('data-wje-select-portaled-option');

		if (option.parentNode !== parent) {
			// Lazy attachment can move a preloaded option into its new source list.
			placeholder.remove();
		} else if (this.contains(placeholder)) {
			placeholder.replaceWith(option);
		} else {
			option.remove();
		}
	}

	#restorePortaledContent = (e) => {
		if (e && e.composedPath()[0] !== e.currentTarget) return;
		this.removeEventListener('wje-infinite-scroll:start', this.#prunePortaledOptions, true);
		for (const { footer, placeholder, parent } of this.#portaledFooterRecords) {
			if (footer.parentNode === parent) placeholder.replaceWith(footer);
			else placeholder.remove();
		}
		this.#portaledFooterRecords = [];

		for (const record of this.#portaledOptionRecords) this.#releasePortaledOption(record);
		this.#portaledOptionRecords = [];
	}

	#focusFindInput() {
		if (!this.hasAttribute('find') || !(this.findEl instanceof HTMLElement)) return;

		requestAnimationFrame(() => {
			const input = this.findEl.input || this.findEl.shadowRoot?.querySelector('input');

			if (input instanceof HTMLElement) {
				input.focus();
			}
		});
	}

	#syncOptionCheckbox(option) {
		const checkbox = option.querySelector('wje-checkbox[slot="check"]');
		if (!checkbox) return;

		const isSelected = option.hasAttribute('selected');
		checkbox.checked = isSelected;
		if (isSelected) {
			checkbox.setAttribute('checked', '');
		} else {
			checkbox.removeAttribute('checked');
		}
	}
}
