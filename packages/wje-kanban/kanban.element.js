import { safeUrl } from '../utils/url.js';
import Checkbox from '../wje-checkbox/checkbox.js';
import { default as WJElement } from '../wje-element/element.js';
import MenuItem from '../wje-menu-item/menu-item.js';
import styles from './styles/styles.css?inline';

/**
 * `Kanban` is a custom web component that represents a Kanban board with draggable columns and cards.
 * @summary This element represents a Kanban board.
 * @documentation https://elements.webjet.sk/components/kanban
 * @status stable
 * @augments {WJElement}
 * @attribute {string} url - Relative or HTTP(S) endpoint returning cards with id, body and status.name.
 * @slot - The default slot for the Kanban board.
 * @csspart native-infinite-scroll - Styles the native part of the Kanban board.
 * @tag wje-kanban
 */
export default class Kanban extends WJElement {
    #draggedCard = null;
    #pageRequest = 0;

    /**
     * Creates an instance of Kanban.
     * @class
     */
    constructor() {
        super();
        this.totalPages = 0; // Total number of pages
        this.isLoading = []; // Array to hold loading status of each page
        this._response = {}; // Response from the API
        this.isDragging = false; // Flag to indicate if an element is being dragged
        this.selectedCards = []; // Array to hold selected cards
    }

    /**
     * Dependencies of the Option component.
     */
    dependencies = {
        'wje-checkbox': Checkbox,
        'wje-menu-item': MenuItem,
    };

    /**
     * Sets the URL for fetching data.
     * @param value {string}
     */
    set response(value) {
        this._response = value;
    }

    /**
     * Gets the URL for fetching data.
     * @returns {*|{}|{}}
     */
    get response() {
        return this._response;
    }

    /**
     * Sets the URL for fetching data.
     * @param value {array}
     */
    set selectedItems(value) {
        this._selectedItems = value;
    }

    /**
     * Gets the URL for fetching data.
     * @returns {Array}
     */
    get selectedItems() {
        return this._selectedItems;
    }

    /**
     * Sets the URL for fetching data.
     * @type {string}
     */
    className = 'Kanban';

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
        return [];
    }

    /**
     * Sets up the attributes for the component.
     */
    setupAttributes() {
        this.isShadowRoot = 'open';
        this.syncAria();
    }

    /**
     * Prepares the component before drawing.
     * @param {object} context The context for drawing.
     * @param {object} store The store for drawing.
     * @param {object} params The parameters for drawing.
     */
    async beforeDraw(context, store, params) {
        const request = ++this.#pageRequest;
        const cards = await this.getPages();
        if (request === this.#pageRequest) this.response = cards;
    }

    /** Prevent late pages from changing the selection model after removal. */
    componentCleanup() {
        this.#pageRequest++;
    }

    /**
     * Draws the component after it has been prepared.
     * @returns {DocumentFragment}
     */
    draw() {
        let fragment = document.createDocumentFragment();

        let native = document.createElement('div');
        native.classList.add('native');
        native.setAttribute('part', 'native-infinite-scroll');

        let pools = this.getPool(this.response, this.poolName);

        // Add pools to the native element
        for (const [statusName, items] of Object.entries(pools)) {
            const pool = this.htmlPool(statusName, items.length);
            native.appendChild(pool);
            this.customForeach(pool, items);
        }

        fragment.appendChild(native);

        return fragment;
    }

    /**
     * Sync ARIA attributes on host.
     */
    syncAria() {
        if (!this.hasAttribute('role')) {
            this.setAriaState({ role: 'region' });
        }

        const ariaLabel = this.getAttribute('aria-label');
        const label = this.getAttribute('label');
        if (!ariaLabel && label) {
            this.setAriaState({ label });
        }
    }

    /**
     * Called after the component has been drawn.
     */
    afterDraw() {
        this.ui = {
            elBoard: this.shadowRoot.getElementById('board'),
            elTotalCardCount: this.shadowRoot.getElementById('totalCards'),
            elCardPlaceholder: null,
        };

        this.setupDragAndDropEvents();
        this.setupSelectAllCardsEvent();
        this.setupMenuItemClickEvents();
    }

    /**
     * Iterates over a list of items, generates an HTML card for each, and appends it to the specified pool's content area.
     * @param {HTMLElement} pool The container element where the cards will be appended. It should contain an element with the class `.pool-content`.
     * @param {Array} items An array of items used to generate HTML cards.
     */
    customForeach = (pool, items) => {
        for (const item of items) {
            let card = this.htmlCard(item);
            pool.querySelector('.pool-content').appendChild(card);
        }
    };

    /**
     * Sets up the drag and drop events for the component.
     */
    setupDragAndDropEvents() {
        this.live('dragstart', '.pool .card', (e) => {
            this.isDragging = true;
            this.#draggedCard = e.target;
            e.dataTransfer.clearData();
            e.dataTransfer.setData('text/plain', e.target.dataset.id);
            e.dataTransfer.dropEffect = 'move';
            e.target.style.opacity = '0.5';

            const rect = e.target.getBoundingClientRect();

            this.draggedElementWidth = rect.width;
            this.draggedElementHeight = rect.height;
        });

        this.live('dragend', '.pool .card', (e) => {
            e.target.style.opacity = '';
            if (this.ui.elCardPlaceholder) {
                this.ui.elCardPlaceholder.remove();
            }
            this.ui.elCardPlaceholder = null;
            this.#draggedCard = null;
            this.isDragging = false;
        });

        this.live('dragover', '.pool, .pool .card, .pool .card-placeholder', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';

            if (e.target.classList.contains('pool')) {
                e.target.appendChild(this.getCardPlaceholder());
            } else if (e.target.classList.contains('card')) {
                e.target.parentNode.insertBefore(this.getCardPlaceholder(), e.target);
            }
        });

        this.live('drop', '.pool, .pool .card-placeholder', (e) => {
            e.preventDefault();
            const card = this.#draggedCard;
            if (!this.isDragging || !this.shadowRoot.contains(card)) return;

            if (e.target.classList.contains('pool')) {
                e.target.querySelector('.pool-content').appendChild(card);
            } else if (e.target.classList.contains('card-placeholder')) {
                e.target.parentNode.replaceChild(card, e.target);
            }

            window.setTimeout(this.updateColumnItemCount, 100);
        });
    }

    /**
     * Sets up the select all cards event for the component.
     */
    setupSelectAllCardsEvent() {
        // Event listener for selecting all cards in a pool
        this.live('wje-toggle:change', '.select-all-cards', (e) => {
            const pool = e.target.closest('.pool');
            this.updateSelectedCards(pool, e.target.checked);
        });

        // Event listener for selecting individual cards
        this.live('wje-toggle:change', '.select-card', (e) => {
            const card = e.target.closest('.card');
            this.setSelectedCards(e.target.checked, card);

            if (this.selectedCards.length === 0) {
                e.target.closest('.pool').querySelector('.select-all-cards').checked = false;
            }

            this.setSelectedItems();
        });
    }

    /**
     * Sets up the menu item click events for the component.
     */
    setupMenuItemClickEvents() {
        this.context.querySelectorAll('wje-menu-item').forEach((menuItem) => {
            menuItem.removeEventListener('wje-menu-item:click', this.menuItemClickHandler);
        });

        this.context.querySelectorAll('wje-menu-item').forEach((menuItem) => {
            menuItem.addEventListener('wje-menu-item:click', this.menuItemClickHandler);
        });
    }

    /**
     * Handles the menu item click event.
     * @param e
     */
    menuItemClickHandler = (e) => {
        const action = e.target.dataset.action;
        const pool = e.target.closest('.pool');

        this.handlePoolAction(action, pool);
    };

    /**
     * Updates the selected cards in the pool.
     * @param pool {HTMLElement}
     * @param isChecked {boolean}
     */
    updateSelectedCards(pool, isChecked) {
        const cards = pool.querySelectorAll('.pool-content .card');

        cards.forEach((card) => {
            const checkbox = card.querySelector('wje-checkbox');
            if (checkbox) {
                checkbox.checked = isChecked;
            }

            this.setSelectedCards(isChecked, card);
        });

        this.setSelectedItems();
    }

    /**
     * Updates the column item count.
     */
    updateColumnItemCount = () => {
        const pools = this.shadowRoot.querySelectorAll('.pool');

        pools.forEach((pool) => {
            const itemCount = pool.querySelectorAll('.pool-content .card').length;
            let itemCountDisplay = pool.querySelector('.item-count');

            itemCountDisplay.textContent = itemCount;
        });
    };

    /**
     * Handles the pool action.
     * @param action {string}
     * @param pool {HTMLElement}
     */
    handlePoolAction(action, pool) {
        switch (action) {
            case 'move-left':
                this.movePool(pool, 'left');
                break;
            case 'move-right':
                this.movePool(pool, 'right');
                break;
            case 'rename-pool':
                this.renamePool(pool);
                break;
            default:
                console.error(`Neznáma akcia: ${action}`);
        }
    }

    /**
     * Moves the pool in the specified direction.
     * @param pool {HTMLElement}
     * @param direction {string}
     */
    movePool(pool, direction) {
        const parent = pool.parentElement;

        // Najprv odstránime všetky event listenery z aktuálnych stĺpcov (pools)
        // Array.from(parent.children).forEach(removeEventListeners);

        if (direction === 'left' && pool.previousElementSibling) {
            // Presunieme pool doľava
            parent.insertBefore(pool, pool.previousElementSibling);
        } else if (direction === 'right' && pool.nextElementSibling) {
            // Presunieme pool doprava
            parent.insertBefore(pool.nextElementSibling, pool);
        }

        // Po presune stĺpcov (pools) musíme znova pripojiť event listenery
        this.setupMenuItemClickEvents();
    }

    /**
     * Renames the pool.
     * @param pool {HTMLElement}
     */
    renamePool(pool) {
        const newName = prompt('Zadajte nový názov pre stĺpec:');
        if (newName) {
            const header = pool.querySelector('.pool-header h4');
            const count = document.createElement('span');
            count.classList.add('item-count');
            header.replaceChildren(newName, ' (', count, ' položiek)');
            this.updateColumnItemCount(); // Aktualizovať počet položiek po premenovaní
        }
    }

    /**
     * Gets the card placeholder.
     * @returns {null|*}
     */
    getCardPlaceholder() {
        if (!this.ui.elCardPlaceholder) {
            this.ui.elCardPlaceholder = document.createElement('div');
            this.ui.elCardPlaceholder.className = 'card-placeholder';

            this.ui.elCardPlaceholder.style.width = this.draggedElementWidth + 'px';
            this.ui.elCardPlaceholder.style.height = this.draggedElementHeight + 'px';
        } else {
            this.ui.elCardPlaceholder.style.width = this.draggedElementWidth + 'px';
            this.ui.elCardPlaceholder.style.height = this.draggedElementHeight + 'px';
        }
        return this.ui.elCardPlaceholder;
    }

    /**
     * Adds a live event listener to the component.
     * @param eventType {string}
     * @param selector {string}
     * @param callback {function}
     */
    live(eventType, selector, callback) {
        const attachListener = (root) => {
            root.addEventListener(
                eventType,
                (e) => {
                    if (e.target.matches(selector)) {
                        callback.call(e.target, e);
                    }
                },
                false
            );
        };

        const traverseAndAttach = (root) => {
            attachListener(root);

            root.querySelectorAll('*').forEach((node) => {
                if (node.shadowRoot) {
                    traverseAndAttach(node.shadowRoot);
                }
            });
        };

        traverseAndAttach(this.shadowRoot || this); // Start from the Shadow DOM if it exists
    }

    /**
     * Sets the selected cards.
     * @param isChecked {boolean}
     * @param card {HTMLElement}
     */
    setSelectedCards(isChecked, card) {
        if (isChecked) {
            if (!this.selectedCards.includes(card)) {
                this.selectedCards.push(card);
            }
        } else {
            this.selectedCards = this.selectedCards.filter((selectedCard) => selectedCard !== card);
        }
    }

    /**
     * Sets the selected items.
     */
    setSelectedItems() {
        const selectedIds = this.selectedCards.map((card) => card.getAttribute('data-id'));
        this.selectedItems = this.response.filter((item) => selectedIds.includes(item?.id));
    }

    /**
     * Fetches cards from an HTTP(S) endpoint. An invalid URL leaves the board empty.
     * @param {number} page Zero-based page number.
     * @returns {Promise<Array>} Cards returned by the endpoint.
     */
    async getPages(page = 0) {
        const url = safeUrl(this.url, 'api');
        if (!url) return [];

        const params = new URLSearchParams({ page });
        if (this.size !== undefined && this.size !== null) params.set('size', this.size);
        const response = await fetch(`${url}${url.includes('?') ? '&' : '?'}${params}${this.queryParams ?? ''}`);
        if (!response.ok) {
            throw new Error(`An error occurred: ${response.status}`);
        }
        const cards = await response.json();
        return Array.isArray(cards) ? cards : [];
    }

    /**
     * Groups cards by status without reserving any names for inherited object properties.
     * @param {Array} data Cards from the API.
     * @param {string} poolName Reserved for custom grouping.
     * @returns {Record<string, Array>} Cards indexed by column name.
     */
    getPool = (data, poolName) => {
        return data.reduce((acc, item) => {
            const statusName = item?.status?.name;
            if (typeof statusName !== 'string' && typeof statusName !== 'number') return acc;
            if (!acc[statusName]) {
                acc[statusName] = [];
            }
            acc[statusName].push(item);
            return acc;
        }, Object.create(null));
    };

    /**
     * Returns the HTML for the pool.
     * @param title {string}
     * @param countItems {number}
     * @returns {Element}
     */
    htmlPool = (title, countItems) => {
        let poolHtml = document.createElement('div');
        poolHtml.classList.add('pool');

        let header = document.createElement('div');
        header.classList.add('pool-header');

        let checkbox = document.createElement('wje-checkbox');
        checkbox.setAttribute('type', 'checkbox');
        checkbox.classList.add('select-all-cards');
        checkbox.title = 'Select all cards';

        let h4 = document.createElement('h4');
        h4.textContent = title;

        let badge = document.createElement('wje-badge');
        badge.setAttribute('color', 'danger');
        badge.classList.add('item-count');
        badge.textContent = countItems;

        let dropdown = document.createElement('wje-dropdown');
        dropdown.setAttribute('placement', 'bottom-start');
        dropdown.setAttribute('offset', '5');
        dropdown.setAttribute('collapsible', '');
        const trigger = document.createElement('wje-button');
        trigger.setAttribute('fill', 'link');
        trigger.setAttribute('slot', 'trigger');
        trigger.setAttribute('size', 'small');
        trigger.setAttribute('round', '');
        const icon = document.createElement('wje-icon');
        icon.setAttribute('name', 'dots-vertical');
        trigger.append(icon);

        const menu = document.createElement('wje-menu');
        menu.setAttribute('active', '');
        for (const [action, titleText] of [
            ['rename-pool', 'Zmeniť názov'],
            ['move-left', 'Posunúť doľava'],
            ['move-right', 'Posunúť doprava'],
        ]) {
            const item = document.createElement('wje-menu-item');
            item.dataset.action = action;
            const label = document.createElement('wj-label');
            label.textContent = titleText;
            item.append(label);
            menu.append(item);
        }
        dropdown.append(trigger, menu);

        header.appendChild(checkbox);
        header.appendChild(h4);
        header.appendChild(badge);
        header.appendChild(dropdown);

        let content = document.createElement('div');
        content.classList.add('pool-content');

        poolHtml.appendChild(header);
        poolHtml.appendChild(content);

        return poolHtml;
    };

    /**
     * Creates a draggable card with a checkbox and a plain-text body.
     * @param {object} item Card with a scalar id and body.
     * @returns {HTMLElement} Card element.
     */
    htmlCard = (item) => {
        let card = document.createElement('div');
        card.classList.add('card');
        card.draggable = true;
        card.dataset.id = typeof item.id === 'object' ? '' : (item.id ?? '');

        const checkbox = document.createElement('wje-checkbox');
        checkbox.setAttribute('type', 'checkbox');
        checkbox.classList.add('select-card');
        checkbox.title = 'Select card';

        const body = document.createElement('div');
        body.textContent = typeof item.body === 'object' ? '' : (item.body ?? '');
        card.append(checkbox, body);

        return card;
    };

    dispatchEvent(event) {
        return false;
    }
}
