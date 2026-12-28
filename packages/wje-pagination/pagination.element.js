import { createIcon } from '../utils/dom.js';
import { Localizer } from '../utils/localize.js';
import { default as WJElement, event } from '../wje-element/element.js';
import { paginate } from './service/service.js';
import Icon from '../wje-icon/icon.js';
import Button from '../wje-button/button.js';
import styles from './styles/styles.css?inline';

/**
 * @summary This class represents the Pagination component for navigating through paginated content and dynamically updating navigation elements based on attributes like the number of items, page size, etc. Extends the WJElement class.
 * @documentation https://elements.webjet.sk/components/pagination
 * @status stable
 * @augments WJElement
 * @dependency wje-icon, wje-button
 * @attribute {number} sibling-count - Number of page numbers on either side of the current page. Overrides max-pages when set.
 * @slot previous-icon - Icon for the previous page button. Defaults to chevron-left.
 * @slot next-icon - Icon for the next page button. Defaults to chevron-right.
 * @csspart native - The wrapper element for the pagination component.
 * @csspart summary - The wrapper for the page-size selector and item range.
 * @csspart page-size - The wrapper for the page-size label and selector.
 * @csspart page-size-label - The page-size selector label.
 * @csspart page-size-select - The page-size selector.
 * @csspart info - The item range information.
 * @csspart pages - The page navigation wrapper.
 * @csspart page-button - Any pagination button.
 * @csspart page-number - A numbered page button.
 * @csspart current-page - The current page button.
 * @csspart first-button - The button that navigates to the first page.
 * @csspart previous-button - The button that navigates to the previous page.
 * @csspart next-button - The button that navigates to the next page.
 * @csspart last-button - The button that navigates to the last page.
 * @csspart dots - The page range ellipsis.
 * @cssproperty [--wje-pagination-gap=1rem] - Gap between the summary and page navigation.
 * @cssproperty [--wje-pagination-summary-gap=1rem] - Gap between summary items.
 * @cssproperty [--wje-pagination-page-size-gap=var(--wje-spacing-small)] - Gap between the page-size label and selector.
 * @cssproperty [--wje-pagination-mobile-gap=var(--wje-spacing-x-large)] - Gap between pagination rows below the md container width.
 * @cssproperty [--wje-pagination-page-size-width=68px] - Width of the page-size selector.
 * @cssproperty [--wje-pagination-page-button-width=32px] - Width of pagination buttons.
 * @cssproperty [--wje-pagination-page-button-gap=0.5rem] - Gap between pagination buttons.
 */
export default class Pagination extends WJElement {
    /**
     * Creates an instance of Pagination.
     */
    constructor() {
        super();
        this.localizer = new Localizer(this);

        this._paginateObj = null;
    }

    /**
     * Sets the value of the 'page' attribute for the object.
     * @param {string} value The value to set for the 'page' attribute.
     */
    set page(value) {
        this.setAttribute('page', value);
    }

    /**
     * Retrieves the current page number as a numeric value.
     * @returns {number} The current page number. Returns 0 if the attribute 'page' is not set or is not a numeric value.
     */
    get page() {
        return +this.getAttribute('page') || 0;
    }

    /**
     * Sets the maximum number of pages.
     * Updates the 'max-pages' attribute with the provided value.
     * @param {number|string} value The maximum number of pages to set. Can be a number or a parsable string representing a number.
     */
    set maxPages(value) {
        this.setAttribute('max-pages', value);
    }

    /**
     * Gets the maximum number of pages.
     * This getter retrieves the value of the "max-pages" attribute from the element.
     * If the attribute is not set or is invalid, it defaults to 10.
     * @returns {number} The maximum number of pages as a numeric value.
     */
    get maxPages() {
        return +this.getAttribute('max-pages') || 10;
    }

    /**
     * Sets the number of page numbers on each side of the current page.
     * @param {number|null} value A non-negative integer, or null to restore max-pages.
     */
    set siblingCount(value) {
        if (value === null || value === undefined) {
            this.removeAttribute('sibling-count');
        } else {
            this.setAttribute('sibling-count', value);
        }
    }

    /**
     * Reads the optional number of adjacent pages.
     * @returns {number|null} The number on each side, or null for the default range.
     */
    get siblingCount() {
        const value = this.getAttribute('sibling-count');
        const count = Number(value);
        return value?.trim() && Number.isSafeInteger(count) && count >= 0 ? count : null;
    }

    /**
     * Sets the `pageSize` attribute to the specified value.
     * @param {number|string} value The desired page size value. This can be a number or a string representation of the size.
     */
    set pageSize(value) {
        this.setAttribute('page-size', value);
    }

    /**
     * Retrieves the value of the 'page-size' attribute and converts it to a number.
     * If the attribute is not set or is invalid, returns the default value of 3.
     * @returns {number} The numeric value of the 'page-size' attribute or the default value of 3.
     */
    get pageSize() {
        return +this.getAttribute('page-size') || 3;
    }

    /**
     * Sets the total number of items.
     * @param {number} value The new total number of items to set.
     */
    set totalItems(value) {
        this.setAttribute('total-items', value);
    }

    /**
     * Retrieves the total number of items represented by the 'total-items' attribute.
     * @returns {number} The total number of items. Defaults to 0 if the attribute is not set or is invalid.
     */
    get totalItems() {
        return +this.getAttribute('total-items') || 0;
    }

    /**
     * Sets the visibility of the first button based on the provided value.
     * Adds the 'show-first-button' attribute when the value is truthy, and removes it otherwise.
     * @param {boolean} value Determines whether to show the first button. If true, the 'show-first-button' attribute is added; if false, it is removed.
     */
    set showFirstButton(value) {
        this.removeAttribute('show-first-button');

        if (value) {
            this.setAttribute('show-first-button', '');
        }
    }

    /**
     * Determines whether the 'show-first-button' attribute is present on the element.
     * @returns {boolean} True if the 'show-first-button' attribute is set; otherwise, false.
     */
    get showFirstButton() {
        return this.hasAttribute('show-first-button');
    }

    /**
     * Sets the visibility of the "last" button. This method controls the presence
     * or absence of the "show-last-button" attribute based on the provided value.
     * @param {boolean} value A boolean value indicating whether to show the "last" button.
     * If true, the "show-last-button" attribute is added;
     * if false, the attribute is removed.
     */
    set showLastButton(value) {
        this.removeAttribute('show-last-button');

        if (value) {
            this.setAttribute('show-last-button', '');
        }
    }

    /**
     * Determines if the 'show-last-button' attribute is present on the element.
     * @returns {boolean} True if the 'show-last-button' attribute is present, otherwise false.
     */
    get showLastButton() {
        return this.hasAttribute('show-last-button');
    }

    /**
     * Sets the pagination object by calculating the pagination details
     * based on the total items, current page, page size, and maximum pages.
     * @param {object} value The value to set the pagination object. The pagination details are computed internally.
     */
    set paginateObj(value) {
        this._paginateObj = value;
    }

    /**
     * Retrieves the pagination object used for managing paginated data.
     * @returns {object} The pagination object containing details and functionality for paginating data.
     */
    get paginateObj() {
        return this._paginateObj;
    }

    /**
     * Sets the 'round' attribute on the element. If the provided value is truthy,
     * the 'round' attribute is added. If the value is falsy, the attribute is removed.
     * @param {boolean} value A boolean value determining whether to add or remove the 'round' attribute.
     */
    set round(value) {
        this.removeAttribute('round');

        if (value) {
            this.setAttribute('round', '');
        }
    }

    /**
     * Retrieves the value of the 'round' attribute for the current element.
     * @returns {boolean} A boolean indicating whether the 'round' attribute is present on the element.
     */
    get round() {
        return this.hasAttribute('round');
    }

    /**
     * Sets the `show-info` attribute on the element based on the provided value.
     * @param {boolean} value A boolean indicating whether to add or remove the `show-info` attribute.
     */
    set showInfo(value) {
        this.removeAttribute('show-info');

        if (value) {
            this.setAttribute('show-info', '');
        }
    }

    /**
     * Retrieves the value of the 'show-info' attribute.
     * Checks if the 'show-info' attribute is present on the element.
     * @returns {boolean} True if the 'show-info' attribute is present, otherwise false.
     */
    get showInfo() {
        return this.hasAttribute('show-info');
    }

    set showPageSizeOptions(value) {
        if (!value) return;
        this.setAttribute('show-page-size-options', value);
    }

    get showPageSizeOptions() {
        return this.hasAttribute('show-page-size-options');
    }

    set pageSizeOptions(value) {
        if (!value) return;
        this.setAttribute('page-size-options', value);
    }

    /**
     * Retrieves the list of available page size options.
     * This method is used to fetch the values representing the different page size options
     * that can be provided or configured in a paginated component or system.
     * @returns {Array<number>} An array of numbers representing the selectable page size options.
     */
    get pageSizeOptions() {
        let options = this.getAttribute('page-size-options');
        if (!options) return [6, 10, 50, 100, 500];
        return options.split(',').map((o) => +o).filter((o) => !isNaN(o));
    }

    set hideEmpty(value) {
        if (!value) return;
        this.setAttribute('hide-empty', value);
    }

    get hideEmpty() {
        return this.hasAttribute('hide-empty');
    }

    /**
     * Dependencies of the Button element.
     * @type {object}
     */
    dependencies = {
        'wje-icon': Icon,
        'wje-button': Button,
    };

    className = 'Pagination';

    /**
     * Returns the CSS styles for the component.
     * @static
     * @returns {CSSStyleSheet}
     */
    static get cssStyleSheet() {
        return styles;
    }

    /**
     * Getter for the observedAttributes attribute of the input element.
     * @returns {Array} The attributes to observe for changes.
     */
    static get observedAttributes() {
        return ['page', 'total-items', 'page-size', 'sibling-count'];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        this.setAriaState({
            role: 'navigation',
        });
    }

    beforeDraw() {
        this.classList.remove('empty');
        this.removeAttribute("hidden");

        if (!this.totalItems || this.totalItems === 0) {
            this.classList.add('empty');
            if (this.hideEmpty)
                this.setAttribute("hidden", "");

            return;
        }

        this.paginateObj = paginate(this.totalItems, this.page + 1, this.pageSize, this.maxPages, this.siblingCount);
    }

    /**
     * Creates a document fragment, appends a new slot element to it, and returns the fragment.
     * @returns {DocumentFragment} A document fragment containing a slot element.
     */
    draw() {
        let fragment = document.createDocumentFragment();

        let native = document.createElement('div');
        native.setAttribute('part', 'native');
        native.classList.add('native-pagination');

        native.append(this.htmlPagination());

        fragment.append(native);

        return fragment;
    }

    /**
     * Creates a pagination control for navigating between pages of content.
     * This method generates and returns a document fragment containing pagination controls, including buttons for navigating to the first, previous, next, and last pages, as well as optional informational text about the current set of displayed items and total number of items.
     * @returns {DocumentFragment} A document fragment containing the pagination controls.
     */
    htmlPagination() {
        let fragment = document.createDocumentFragment();

        let summary = document.createElement('div');
        summary.setAttribute('part', 'summary');
        summary.classList.add('summary');

        let pageSize = document.createElement('div');
        pageSize.setAttribute('part', 'page-size');
        pageSize.classList.add('page-size');

        let pageSizeLabel = document.createElement('span');
        pageSizeLabel.setAttribute('part', 'page-size-label');
        pageSizeLabel.classList.add('page-size-label');
        pageSizeLabel.textContent = this.localizer.translate('wj.pagination.itemsPerPage');

        let select = document.createElement('wje-select');
        select.setAttribute('part', 'page-size-select');
        select.setAttribute('portaled', '');
        select.setAttribute('size', 'small');
        select.setAttribute('variant', 'standard');
        select.setAttribute('value', this.pageSize);
        select.setAttribute('aria-label', pageSizeLabel.textContent);
        select.addEventListener('wje-select:change', (e) => {

            if(+e.detail.context.value[0] !== this.pageSize) {
                this.pageSize = +e.detail.context.value[0];
                this.page = 0; // Reset to first page when page size changes
                event.dispatchCustomEvent(this, 'wje-pagination:page-change', { page: this.page, pageSize: this.pageSize });
            }
        });

        let options = this.pageSizeOptions.map((o) => {
            let option = document.createElement('wje-option');
            option.value = o;
            option.textContent = o;
            return option;
        });

        let info = document.createElement('div');
        info.setAttribute('part', 'info');
        info.classList.add('info');
        info.textContent = `${this.paginateObj?.startIndex + 1} - ${this.paginateObj?.endIndex + 1} ${this.localizer.translate('wj.pagination.of')} ${this.totalItems}`;

        let pagination = document.createElement('div');
        pagination.setAttribute('part', 'pages');
        pagination.classList.add('pages');

        const button = document.createElement('wje-button');
        button.setAttribute('part', 'page-button');
        button.setAttribute('fill', 'link');
        if (this.round) button.setAttribute('round', '');

        // First button
        let firstButton = button.cloneNode(true);
        firstButton.setAttribute('part', 'page-button first-button');
        firstButton.title = this.localizer.translate('wj.pagination.first');
        firstButton.setAttribute('label', firstButton.title);
        firstButton.append(createIcon('chevron-left-pipe', { slot: 'icon-only' }));
        firstButton.addEventListener('click', (e) => this.pageClickAction(e, 0));

        // Previous button
        const prevButton = button.cloneNode(true);
        prevButton.setAttribute('part', 'page-button previous-button');
        prevButton.title = this.localizer.translate('wj.pagination.prev');
        prevButton.setAttribute('label', prevButton.title);
        const prevIcon = document.createElement('slot');
        prevIcon.name = 'previous-icon';
        prevIcon.slot = 'icon-only';
        prevIcon.append(createIcon('chevron-left'));
        prevButton.append(prevIcon);
        if (this.page === 0) prevButton.disabled = true;
        prevButton.addEventListener('click', (e) => this.pageClickAction(e, this.page - 1));

        // Next button
        const nextButton = button.cloneNode(true);
        nextButton.setAttribute('part', 'page-button next-button');
        nextButton.title = this.localizer.translate('wj.pagination.next');
        nextButton.setAttribute('label', nextButton.title);
        const nextIcon = document.createElement('slot');
        nextIcon.name = 'next-icon';
        nextIcon.slot = 'icon-only';
        nextIcon.append(createIcon('chevron-right'));
        nextButton.append(nextIcon);
        if (this.page + 1 >= this.paginateObj?.totalPages) nextButton.disabled = true;
        nextButton.addEventListener('click', (e) => this.pageClickAction(e, this.page + 1));

        // Last button
        let lastButton = button.cloneNode(true);
        lastButton.setAttribute('part', 'page-button last-button');
        lastButton.title = this.localizer.translate('wj.pagination.last');
        lastButton.setAttribute('label', lastButton.title);
        lastButton.append(createIcon('chevron-right-pipe', { slot: 'icon-only' }));
        lastButton.disabled = this.paginateObj?.endIndex + 1 >= this.totalItems;
        lastButton.addEventListener('click', (e) =>
            this.pageClickAction(e, this.paginateObj?.totalPages - 1)
        );

        select.append(...options);

        if (this.showFirstButton) pagination.appendChild(firstButton);
        pagination.appendChild(prevButton);
        pagination.appendChild(this.htmlStackButtons(this.paginateObj));
        pagination.appendChild(nextButton);
        if (this.showLastButton) pagination.appendChild(lastButton);

        if (this.showPageSizeOptions) {
            pageSize.append(pageSizeLabel, select);
            summary.append(pageSize);
        }
        if (this.showInfo) summary.append(info);
        if (summary.childElementCount) fragment.append(summary);
        fragment.appendChild(pagination);

        return fragment;
    }

    /**
     * Creates and returns a DocumentFragment containing a series of buttons for pagination purposes,
     * based on the provided pagination object.
     * @param {object} paginateObj An object containing pagination details.
     * @param {number} paginateObj.startPage The first page in the visible range.
     * @param {number} paginateObj.endPage The last page in the visible range.
     * @param {Array<number>} paginateObj.pages An array of page numbers to display in the pagination.
     * @param {number} paginateObj.totalPages Total number of pages available for pagination.
     * @returns {DocumentFragment} A DocumentFragment containing the buttons and additional pagination elements.
     */
    htmlStackButtons(paginateObj) {
        let fragment = document.createDocumentFragment();

        const button = document.createElement('wje-button');
        button.setAttribute('part', 'page-button page-number');
        button.setAttribute('fill', 'link');
        if (this.round) button.setAttribute('round', '');

        let dots = document.createElement('span');
        dots.setAttribute('part', 'dots');
        dots.classList.add('dots');
        dots.setAttribute('aria-hidden', 'true');

        const first = button.cloneNode(true);
        first.textContent = '1';
        first.addEventListener('click', (e) => this.pageClickAction(e, 0));

        const last = button.cloneNode(true);
        last.textContent = paginateObj?.totalPages;
        last.addEventListener('click', (e) => this.pageClickAction(e, paginateObj?.totalPages - 1));

        if (paginateObj?.startPage > 1) {
            fragment.appendChild(first);
            if (paginateObj.startPage > 2) fragment.appendChild(dots);
        }

        paginateObj?.pages.forEach((page) => {
            let newButton = button.cloneNode(true);
            newButton.textContent = page;

            if (page - 1 === this.page) {
                newButton.removeAttribute('fill');
                newButton.setAttribute('aria-current', 'page');
                newButton.setAttribute('part', 'page-button page-number current-page');
            } else {
                newButton.addEventListener('click', (e) => this.pageClickAction(e, page - 1));
            }

            fragment.appendChild(newButton);
        });

        if (paginateObj?.endPage < paginateObj?.totalPages) {
            if (paginateObj.endPage < paginateObj.totalPages - 1) fragment.appendChild(dots.cloneNode(true));
            fragment.appendChild(last);
        }

        return fragment;
    }

    /**
     * Handles the click action for pagination and updates the current page.
     * If the clicked page number is the same as the current page, no action is performed.
     * Otherwise, the current page is updated to the new page number, and a custom event
     * 'wje-pagination:page-change' is dispatched with the pagination object.
     * @param {Event} e The event triggered by the page click.
     * @param {number} page The page number that was clicked.
     */
    pageClickAction = (e, page) => {
        if (+page === this.page || this.page > this.paginateObj.totalPages) return;
        this.page = page;
        event.dispatchCustomEvent(this, 'wje-pagination:page-change', { page: this.page, pageSize: this.pageSize });
    };
}

Pagination.define('wje-pagination', Pagination);
