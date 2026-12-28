import { fetchApi, safeUrl } from '../utils/url.js';
import { hasOwn, isDataKey, optionField } from '../utils/keys.js';
import { default as WJElement, event } from '../wje-element/element.js';
import InfiniteScroll from '../wje-infinite-scroll/infinite-scroll.js';
import List from '../wje-list/list.js';
import Option from '../wje-option/option.js';

import styles from './styles/styles.css?inline';

/**
 * `Options` is a custom web component that represents a set of options. It extends from `WJElement`.
 * @summary This element represents a set of options.
 * @documentation https://elements.webjet.sk/components/options
 * @status stable
 * @tag wje-options
 */

export default class Options extends WJElement {

	#loadedOptions = [];
	#pageRequest = 0;

	#drawPreloadedElements = [];

	constructor() {
		super();
	}

	dependencies = {
		'wje-option': Option,
		'wje-infinite-scroll': InfiniteScroll,
		'wje-list': List,
	}

	/**
	 * Sets the option array path attribute.
	 * @param {string} value The value to set for the option array path.
	 */
	set optionArrayPath(value) {
		this.setAttribute('option-array-path', value);
	}

	/**
	 * Gets the option array path attribute.
	 * @returns {string} The value of the option array path attribute or "data" if not set.
	 */
	get optionArrayPath() {
		return this.getAttribute('option-array-path');
	}

	/**
	 * Checks if the option array path attribute is present.
	 * @returns {boolean} True if the option array path attribute is present, false otherwise.
	 */
	get hasOptionArrayPath() {
		return this.hasAttribute('option-array-path');
	}

	/**
	 * Gets the dropdown height attribute.
	 * @returns {string} The value of the dropdown height attribute or "100%" if not set.
	 */
	get dropdownHeight() {
		return this.getAttribute('dropdown-height') || '100%';
	}

	/**
	 * Sets the dropdown height attribute.
	 * @param {string} value The value to set for the dropdown height.
	 */
	set dropdownHeight(value) {
		this.setAttribute('dropdown-height', value);
	}

	/**
	 * Sets the item value attribute.
	 * @param {string} value The value to set for the item value.
	 */
	set itemValue(value) {
		this.setAttribute('item-value', value);
	}

	/**
	 * Gets the item value attribute.
	 * @returns {string} The value of the item value attribute or "value" if not set.
	 */
	get itemValue() {
		return this.getAttribute('item-value') || 'value';
	}

	/**
	 * Sets the item text attribute.
	 * @param {string} value The value to set for the item text.
	 */
	set itemText(value) {
		this.setAttribute('item-text', value);
	}

	/**
	 * Gets the item text attribute.
	 * @returns {string} The value of the item text attribute or "text" if not set.
	 */
	get itemText() {
		return this.getAttribute('item-text') || 'text';
	}

	/**
	 * Gets the lazy load size attribute.
	 * @returns {number} The value of the lazy load size attribute or 10 if not set.
	 */
	get lazyLoadSize() {
		return this.getAttribute('lazy-load-size') || 10;
	}

	/**
	 * Sets the lazy load size attribute.
	 * @param {number} value The value to set for the lazy load size.
	 */
	set lazyLoadSize(value) {
		this.setAttribute('lazy-load-size', value);
	}

	/**
	 * Sets the search attribute.
	 * @param {string} value The value to set for the search.
	 */
	set search(value) {
		this.setAttribute('search', value);
	}

	/**
	 * Gets the search attribute.
	 * @returns {string} The value of the search attribute.
	 */
	get search() {
		return this.getAttribute('search');
	}

	/**
	 * Checks if the search attribute is present.
	 * @returns {boolean} True if the search attribute is present, false otherwise.
	 */
	get hasSearch() {
		return this.hasAttribute('search');
	}

	/**
	 * Retrieves the value of the 'search-to-query-params' attribute from the current instance.
	 * @returns {string | null} The value of the 'search-to-query-params' attribute, or null if the attribute is not set.
	 */
	get searchToQueryParams() {
		return this.getAttribute('search-to-query-params');
	}

	/**
	 * Sets the value to define search-to-query params behavior.
	 * @param {string} value The value to be set for the search-to-query-params attribute.
	 */
	set searchToQueryParams(value) {
		this.setAttribute('search-to-query-params', value);
	}

	/**
	 * Determines whether the 'search-to-query-params' attribute is present on the element.
	 * @returns {boolean} True if the 'search-to-query-params' attribute exists, otherwise false.
	 */
	get hasSearchToQueryParams() {
		return this.hasAttribute('search-to-query-params');
	}

	/**
	 * Sets the value of the search parameter name attribute.
	 * @param {string} value The string value to set as the search parameter name.
	 */
	set searchParamName(value) {
		this.setAttribute('search-param-name', value);
	}

	/**
	 * Gets the search parameter name used in queries.
	 * Retrieves the value of the 'search-param-name' attribute.
	 * If the attribute is not set, it defaults to 'search'.
	 * @returns {string} The search parameter name used for queries.
	 */
	get searchParamName() {
		return this.getAttribute('search-param-name') || 'search';
	}

	/**
	 * Sets the queryParams attribute on the element.
	 * @param {string} value The query parameters to set, represented as a string.
	 */
	set queryParams(value) {
		this.setAttribute('query-params', value);
	}

	/**
	 * Retrieves the value of the 'query-params' attribute.
	 * @returns {string | null} The value of the 'query-params' attribute, or null if the attribute is not set.
	 */
	get queryParams() {
		return this.getAttribute('query-params');
	}

	/**
	 * Sets the lazy attribute.
	 * @param {boolean} value The value to set for the lazy attribute.
	 */
	set lazy(value) {
		this.setAttribute('lazy', value);
	}

	/**
	 * Checks if the lazy attribute is present.
	 * @returns {boolean} True if the lazy attribute is present, false otherwise.
	 */
	get lazy() {
		return this.hasAttribute('lazy');
	}

	/**
	 * Gets the loaded options.
	 * @returns {Array} The loaded options.
	 */
	get options() {
		return this.loadedOptions?.flat();
	}

	/**
	 * Gets the loaded options.
	 * @type {Array}
	 */
	get loadedOptions() {
		return this.#loadedOptions;
	}

	/**
	 * Sets the loaded options.
	 * @type {Array}
	 */
	set loadedOptions(loadedOptions) {
		this.#loadedOptions = loadedOptions;
	}

	/**
	 * Array of preloaded elements.
	 * @type {Array}
	 * @private
	 */
	get drawPreloadedElements() {
		return this.#drawPreloadedElements;
	}

	/**
	 * Sets the elements that are preloaded and ready to be drawn.
	 * @param {Array|object} elements The elements to be set for preloading. This can be an array or a specific object containing drawable elements.
	 */
	set drawPreloadedElements(elements) {
		this.#drawPreloadedElements = elements;
	}

	className = 'Options';

	/**
	 * Returns the CSS styles for the component.
	 * @static
	 * @returns {CSSStyleSheet} The CSS styles for the component.
	 */
	static get cssStyleSheet() {
		return styles;
	}

	/**
	 * Retrieves an array of attributes that should be observed for changes.
	 * The method returns a list of attribute names that the browser will monitor for changes.
	 * @returns {Array<string>} An array of attribute names to observe.
	 */
	static get observedAttributes() {
		return ['search', 'attached'];
	}

	/**
	 * Sets up the attributes for the component.
	 */
	setupAttributes() {
		this.isShadowRoot = 'open';
		this.syncAria();
	}

	/**
	 * Renders options and clears only the list when restarting a lazy search.
	 * @returns {DocumentFragment}
	 */
	async draw() {
		let fragment = document.createDocumentFragment();

		const slot = document.createElement('slot');
		fragment.appendChild(slot);
		this.syncAria();

		if (this.lazy) {
			if (this.contains(this.infiniteScroll)) {
				this.#pageRequest++;
				this.drawPreloadedElements.forEach((el) => { el.remove() });
				this.loadedOptions = [];
				this.#getLazyList()?.replaceChildren();
				this.infiniteScroll.totalPages = 0;
				this.infiniteScroll.isLoading = [];
				this.infiniteScroll.refresh();
			}

			let loader = document.createElement('div');
			loader.setAttribute('slot', 'loader');
			loader.append('Loading...');
			loader.classList.add('loader');

			const infiniteScroll = document.createElement('wje-infinite-scroll');
			infiniteScroll.setAttribute('placement', 'wje-list');
			infiniteScroll.setAttribute('height', this.dropdownHeight);
			infiniteScroll.setAttribute('object-name', this.optionArrayPath);
			infiniteScroll.dataToHtml = this.htmlItem;
			infiniteScroll.setCustomData = async (page, signal) => {
				const request = this.#pageRequest;
				const endpoint = safeUrl(this.url, 'api');
				if (!endpoint) throw new TypeError('Invalid options URL');
				const search = this.search || '';
				const query = new URLSearchParams({ page, size: this.lazyLoadSize });
				let path = endpoint;
				if (search && this.hasSearchToQueryParams) {
					query.set(this.searchParamName, search);
				} else if (search) {
					if (search === '.' || search === '..') return [];
					path += `/${encodeURIComponent(search)}`;
				}
				const processedUrl = `${path}${path.includes('?') ? '&' : '?'}${query}${this.queryParams ? `&${this.queryParams}` : ''}`;

				const res = await this.service.get(processedUrl, null, false, signal);
				// refresh() aborts the previous request on the next animation frame.
				if (request !== this.#pageRequest) throw new DOMException('Options reloaded', 'AbortError');
				// Each search can use a different value field than Infinite Scroll's default id.
				const key = this.itemValue;
				infiniteScroll.compareFunction = (item, drawn) => optionField(item, key) === optionField(drawn, key);
				const filteredOptions = this.filterOutDrawnOptions(res);
				this.loadedOptions.push(...this.processData(filteredOptions));

				return filteredOptions;
			};

			const list = document.createElement('wje-list');

			infiniteScroll.append(list);
			infiniteScroll.append(loader);

			if (this.hasAttribute('attached') && !this.hasSearch) {
				this.appendChild(infiniteScroll);
				this.drawPreloadedElements.forEach((el) => {
					list.appendChild(el);
				});
				this.infiniteScroll = infiniteScroll;
			}
		} else {
			const request = ++this.#pageRequest;
			const response = await this.getPages();
			if (request !== this.#pageRequest) return fragment;
			this.response = response;

			let optionsData = this.filterOutDrawnOptions(this.response);
			optionsData = this.processData(optionsData);

			this.loadedOptions.push(...optionsData);

			this.append(...optionsData.map(this.htmlItem));

			event.dispatchCustomEvent(this, 'wje-options:load', {});
		}

		return fragment;
	}

	/**
	 * Syncs ARIA attributes on the host element.
	 */
	syncAria() {
		const isMultiple = this.closest('wje-select')?.hasAttribute('multiple');
		this.setAriaState({
			role: 'listbox',
			multiselectable: isMultiple ? 'true' : undefined,
		});
	}

	afterDraw() {
		event.addListener(this.infiniteScroll, 'wje-infinite-scroll:load', null, this.dispatchOptionsLoadEvent);
	}

	dispatchOptionsLoadEvent = (e) => {
		// Wait for next paint cycle to ensure options are in DOM
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				event.dispatchCustomEvent(this, 'wje-options:load', {});
			});
		});
	}

	/**
	 * Processes the provided data based on the optional array path set in the instance.
	 * @param {object} data The input data to be processed.
	 * @returns {Array} The resolved options array from the data or an empty array if no match is found.
	 */
	processData(data) {
		const splittedOptionArrayPath = this.optionArrayPath ? this.optionArrayPath?.split('.') : null;
		let options = data;

		for (const path of splittedOptionArrayPath ?? []) {
			if (!isDataKey(path) || !hasOwn(options, path)) return [];
			options = options[path];
		}

		return Array.isArray(options) ? options : [];
	}

	/**
	 * Filters out options from the response object that have already been drawn, based on the specified option array path.
	 * @param {object} response The response object containing data to process.
	 * @returns {object} The filtered response object with drawn options removed.
	 */
	filterOutDrawnOptions(response) {
		const splittedOptionArrayPath = this.optionArrayPath ? this.optionArrayPath?.split('.') : [];
		let filteredResponse = structuredClone(response);

		filteredResponse = this.recursiveUpdate(filteredResponse, splittedOptionArrayPath);
		return filteredResponse;
	}

	/**
	 * Recursively updates the object based on the provided path to the property.
	 * @param {object | Array | null} object
	 * @param {Array<string> | null} pathToProperty
	 * @returns {object | Array | null}
	 */
	recursiveUpdate = (object, pathToProperty) => {
		if (pathToProperty.length === 0) {
			if (!Array.isArray(object)) return [];
			return object.filter((option) => option !== null && typeof option === 'object' &&
				!this.loadedOptions.some((loaded) => loaded[this.itemValue] === option[this.itemValue])
			);
		}

		const [currentPath, ...remainingPath] = pathToProperty;
		if (!isDataKey(currentPath) || !hasOwn(object, currentPath) || typeof object !== 'object') return object;
		object[currentPath] = this.recursiveUpdate(object[currentPath], remainingPath);
		return object;
	};

	/**
	 * Generates an HTML option element based on the provided item.
	 * @param {object} item The item to generate the option element for.
	 * @returns {HTMLElement} The generated option element.
	 */
	htmlItem = (item) => {
		let option = document.createElement('wje-option');

		const value = optionField(item, this.itemValue);
		const text = optionField(item, this.itemText);
		option.setAttribute('value', value ?? '');
		option.innerText = text ?? '';

		return option;
	};

	/**
	 * Fetches the pages from the provided URL.
	 * @param {number} page The page number to fetch.
	 * @returns {Promise<object>} The fetched data.
	 * @throws Will throw an error if the response is not ok.
	 */
	async getPages(page) {
		if (!safeUrl(this.url, 'api')) return [];
		const response = await fetchApi(this.url);
		if (!response.ok) {
			throw new Error(`An error occurred: ${response.status}`);
		}
		return await response.json();
	}

	/**
	 * Finds the selected option data based on the given selected option values.
	 * @param {Array} selectedOptionValues The array of selected option values.
	 * @returns {Array} - The array of option data that matches the selected option values.
	 */
	findSelectedOptionData(selectedOptionValues = []) {
		return this.options.filter((option) => selectedOptionValues.includes(option[this.itemValue]));
	}

	/**
	 * Adds an option to the element.
	 * @param {object} optionData The data of the option to be added.
	 */
	addOption(optionData) {
		if (this.loadedOptions.some((option) => option[this.itemValue] === optionData[this.itemValue])) {
			return;
		}

		const item = this.htmlItem(optionData);
		const lazyList = this.#getLazyList();
		this.#drawPreloadedElements.push(item);

		if (lazyList) {
			lazyList.appendChild(item);
		} else {
			this.prepend(item);
		}

		this.loadedOptions.push(optionData);
	}

	#getLazyList() {
		if (!this.lazy) return null;

		return this.infiniteScroll?.querySelector('wje-list') ?? this.querySelector(':scope > wje-infinite-scroll > wje-list');
	}

	/**
	 * Adds options to the element.
	 * @param {Array} optionsData The array of option data to be added.
	 * @param {boolean} [silent] Whether to suppress events triggered by adding options.
	 */
	addOptions(optionsData = [], silent = false) {
		if (Array.isArray(optionsData)) optionsData?.forEach((od) => this.addOption(od, silent));
		else this.addOption(optionsData, silent);
	}

	/** Discard pending results before they can append options or emit a load event. */
	componentCleanup() {
		this.#pageRequest++;
	}

	beforeDisconnect() {
		event.removeListener(this.infiniteScroll, 'wje-infinite-scroll:load', null, this.dispatchOptionsLoadEvent);
	}
}
