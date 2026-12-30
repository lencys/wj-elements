import { isDataKey } from '../utils/keys.js';
import { UniversalService } from '../utils/universal-service.js';
import { Permissions } from '../utils/permissions.js';
import { WjElementUtils } from '../utils/element-utils.js';
import { event } from '../utils/event.js';
import { defaultStoreActions, store } from '../wje-store/store.js';

export default class WJElement extends HTMLElement {
	/** Controls with an internal focus target can opt in to native focus delegation. */
	static delegatesFocus = false;

	#drawingStatus;
	#isAttached;
	#isRendering;
	#moving = false;
	#renderId = 0;
	#originalVisibility;
	#skeletonState = null;
	#updatePending = false;
	#pristine;

	/**
	 * Initializes a new instance of the WJElement class.
	 */

	constructor() {
		super();

		// Initialize ElementInternals when supported.
		if (typeof this.attachInternals === 'function') {
			this.internals = this.attachInternals();
		}

		this.#isAttached = false;
		this.service = new UniversalService({
			store: store,
		});

		// definujeme vsetky zavislosti.
		// Do zavislosti patria len komponenty, ktore su zavisle od ktoreho je zavisly tento komponent
		this.defineDependencies();

		this.#isRendering = false;
		this._dependencies = {};

		/**
		 * @typedef {object} DrawingStatuses
		 * @property {number} CREATED - The component has been created.
		 * @property {number} ATTACHED - The component has been attached to the DOM.
		 * @property {number} BEGINING - The component is beginning to draw.
		 * @property {number} START - The component has started drawing.
		 * @property {number} DRAWING - The component is drawing.
		 * @property {number} DONE - The component has finished drawing.
		 * @property {number} DISCONNECTED - The component has been disconnected from the DOM.
		 */

		/**
		 * WJElement is a base class for custom web components with managed lifecycle, attribute/property sync,
		 * permission-based visibility, and extensibility hooks.
		 * @property {boolean} isAttached - True if the component is currently attached to the DOM.
		 * @property {DrawingStatuses} drawingStatuses - Enum of possible drawing states.
		 * @property {number} drawingStatus - Current drawing status (see drawingStatuses).
		 * @property {boolean} _pristine - True if the component has not been updated since last render.
		 * @property {boolean} isRendering - True if a render is currently in progress.
		 * @property {number|null} rafId - ID of the scheduled animation frame for rendering, or null.
		 * @property {{value: string, priority: string}|null} originalVisibility - Inline visibility saved during connection.
		 * @property {object} params - Stores the current attributes/properties for rendering.
		 * @property {Promise<void>} updateComplete - Promise resolved when the current update/render is complete.
		 * @property {string[]} permission - List of required permissions (from 'permission' attribute).
		 * @property {boolean} isPermissionCheck - Whether permission checking is enabled (from 'permission-check' attribute).
		 * @property {boolean} noShow - Whether the element should be hidden (from 'no-show' attribute).
		 * @property {string|undefined} isShadowRoot - Value of the 'shadow' attribute, if present.
		 * @property {boolean} hasShadowRoot - True if the 'shadow' attribute is present.
		 * @property {string} shadowType - Type of shadow root ('open' by default).
		 * @property {object} store - Reference to the global store instance.
		 * @property {object} defaultStoreActions - Default store actions for arrays and objects.
		 * @property {string[]|undefined} removeClassAfterConnect - Classes to remove after connect (from 'remove-class-after-connect' attribute).
		 * @property {object} dependencies - Registered component dependencies.
		 * @property {HTMLElement|ShadowRoot} context - The rendering context (shadow root or element itself).
		 */
		this.drawingStatuses = {
			CREATED: 0,
			ATTACHED: 1,
			BEGINING: 2,
			START: 3,
			DRAWING: 4,
			DONE: 5,
			DISCONNECTED: 6,
		};

		this.#drawingStatus = this.drawingStatuses.CREATED;

		this.#pristine = true;
		this.#isRendering = false;
		this.rafId = null;
		this.#originalVisibility = null;
		this.params = {};

		this.#prepareUpdate();
	}

	get drawingStatus() {
		return this.#drawingStatus;
	}

	/**
	 * Sets the value of the 'permission' attribute.
	 * @param {string[]} value The value to set for the 'permission' attribute.
	 */
	set permission(value) {
		this.setAttribute('permission', value.join(','));
	}

	/**
	 * Gets the value of the 'permission-check' attribute.
	 * @returns {string[]} The value of the 'permission' attribute.
	 */
	get permission() {
		return this.getAttribute('permission')?.split(',') || [];
	}

	/**
	 * Sets the 'permission-check' attribute.
	 * @param {boolean} value The value to set for the 'permission-check' attribute.
	 */
	set isPermissionCheck(value) {
		if (value) this.setAttribute('permission-check', '');
		else this.removeAttribute('permission-check');
	}

	/**
	 * Checks if the 'permission-check' attribute is present.
	 * @returns {boolean} True if the 'permission-check' attribute is present.
	 */
	get isPermissionCheck() {
		return this.hasAttribute('permission-check');
	}

	set noShow(value) {
		if (value) this.setAttribute('no-show', '');
		else this.removeAttribute('no-show');
	}

	/**
	 * Checks if the 'show' attribute is present.
	 * @returns {boolean} True if the 'show' attribute is present.
	 */
	get noShow() {
		return this.hasAttribute('no-show');
	}

	/**
	 * Sets the 'shadow' attribute.
	 * @param {string} value The value to set for the 'shadow' attribute.
	 */
	set isShadowRoot(value) {
		return this.setAttribute('shadow', value);
	}

	get isShadowRoot() {
		return this.getAttribute('shadow');
	}

	/**
	 * Checks if the 'shadow' attribute is present.
	 * @returns {boolean} True if the 'shadow' attribute is present.
	 */
	get hasShadowRoot() {
		return this.hasAttribute('shadow');
	}

	/**
	 * Gets the value of the 'shadow' attribute or 'open' if not set.
	 * @returns {string} The value of the 'shadow' attribute or 'open'.
	 */
	get shadowType() {
		return this.getAttribute('shadow') || 'open';
	}

	/**
	 * Gets the rendering context, either the shadow root or the component itself.
	 * @returns The rendering context.
	 */
	get context() {
		if (this.hasShadowRoot) {
			return this.shadowRoot;
		} else {
			return this;
		}
	}

	/**
	 * Gets the store instance.
	 * @returns {object} The store instance.
	 */
	get store() {
		return store;
	}

	/**
	 * Returns ElementInternals when available.
	 * @returns {ElementInternals|null}
	 */
	getInternals() {
		return this.internals || null;
	}

		/**
		 * Sets ARIA state via attributes.
		 * Accepts camelCase keys without the "aria" prefix, plus "role".
		 * Example: setAriaState({ role: 'tab', selected: true, controls: 'panel-1' }).
		 * @param {object} state
		 */
	setAriaState(state = {}) {
		if (!state || typeof state !== 'object') return;

		Object.entries(state).forEach(([key, value]) => {
			if (value === undefined || value === null) return;

			if (key === 'role') {
				this.setAttribute('role', value);
				return;
			}

			let attr;
			if (key === 'labelledBy') attr = 'aria-labelledby';
			else if (key === 'describedBy') attr = 'aria-describedby';
			else attr = `aria-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
			// Convert booleans to "true"/"false" strings for aria attributes.
			const normalized = (typeof value === 'boolean') ? (value ? 'true' : 'false') : value;
			this.setAttribute(attr, normalized);
		});
	}

	/**
	 * @typedef {object} ArrayActions
	 * @property {Function} addAction - Adds an item to the array.
	 * @property {Function} deleteAction - Deletes an item from the array.
	 * @property {Function} loadAction - Loads an array.
	 * @property {Function} updateAction - Updates an item in the array.
	 * @property {Function} addManyAction - Adds many items to the array.
	 */

	/**
	 * @typedef {object} ObjectActions
	 * @property {Function} addAction - Replace old object with new object
	 * @property {Function} deleteAction - Delete item based on key
	 * @property {Function} updateAction - Update item based on key
	 */

	/**
	 * Gets the default store actions.
	 * @returns The default store actions for arrays and objects.
	 */
	get defaultStoreActions() {
		return defaultStoreActions;
	}

	/**
	 * Gets the classes to be removed after the component is connected.
	 * @returns An array of class names to remove.
	 */
	get removeClassAfterConnect() {
		return this.getAttribute('remove-class-after-connect')?.split(' ');
	}

	/**
	 * Sets the component dependencies.
	 * @param value The dependencies to set.
	 */
	set dependencies(value) {
		this._dependencies = value;
	}

	/**
	 * Gets the component dependencies.
	 * @returns The component dependencies.
	 */
	get dependencies() {
		return this._dependencies;
	}

	/**
	 * Processes and combines two templates into one.
	 * @param pTemplate The primary template.
	 * @param inputTemplate The secondary template.
	 * @returns The combined template.
	 */
	static processTemplates = (pTemplate, inputTemplate) => {
		const newTemplate = document.createElement('template');
		newTemplate.content.append(inputTemplate.content.cloneNode(true));
		if (pTemplate) newTemplate.content.append(pTemplate.content.cloneNode(true));
		return newTemplate;
	};

	/**
	 * Defines a custom element if not already defined.
	 * @param name The name of the custom element.
	 * @param [elementConstructor] The constructor for the custom element.
	 * @param [options] Additional options for defining the element.
	 */
	static define(name, elementConstructor = this, options = {}) {
		const definedElement = customElements.get(name);

		if (!definedElement) {
			customElements.define(name, elementConstructor, options);
		}
	}

	/**
	 * Defines component dependencies by registering custom elements.
	 */
	defineDependencies() {
		if (this.dependencies) {
			Object.entries(this.dependencies).forEach(([name, component]) => WJElement.define(name, component));
		}
	}

	/**
	 * Hook for extending behavior before drawing the component.
	 * @param context The rendering context, usually the element's shadow root or main DOM element.
	 * @param appStoreObj The global application store for managing state.
	 * @param params Additional parameters or attributes for rendering the component.
	 */
	beforeDraw(context, appStoreObj, params) {
		// Hook for extending behavior before drawing
	}

	/**
	 * Renders the component within the provided context.
	 * @param context The rendering context, usually the element's shadow root or main DOM element.
	 * @param appStoreObj
	 * @param params Additional parameters or attributes for rendering the component.
	 * @returns This implementation does not render anything and returns `null`.
	 * @description
	 * String results are trusted application templates. Bind API fields with DOM text and property setters.
	 * Override this method in subclasses to define custom rendering logic.
	 * @example
	 * class MyComponent extends WJElement {
	 *   draw(context, appStoreObj, params) {
	 *     const div = document.createElement('div');
	 *     div.textContent = 'Hello, world!';
	 *     context.appendChild(div);
	 *   }
	 * }
	 */
	draw(context, appStoreObj, params) {
		return null;
	}

	/**
	 * Hook for extending behavior after drawing the component.
	 * @param context The rendering context, usually the element's shadow root or main DOM element.
	 * @param appStoreObj The global application store for managing state.
	 * @param params Additional parameters or attributes for rendering the component.
	 */
	afterDraw(context, appStoreObj, params) {
		// Hook for extending behavior after drawing
	}

	/**
	 * Optional hook returning application-authored skeleton markup or nodes. Never interpolate untrusted strings.
	 * Prefer declarative skeleton via `<div slot="skeleton">...</div>`.
	 * Return: string | Node | DocumentFragment | null | Promise of those.
	 */
	renderSkeleton(params) {
		return null;
	}

	/**
	 * Retrieves the delay duration for the skeleton display, determining the value based on a hierarchy of overrides and defaults.
	 * The method prioritizes in the following order:
	 * 1. A finite number set as the `_wjSkeletonDelayOverride` property.
	 * 2. A valid numeric value from the `skeleton-delay` attribute.
	 * 3. The `skeletonDelayMs` property, if defined with a finite number.
	 * 4. A default value of 150 if none of the above are set.
	 * @returns {number} The delay in milliseconds before the skeleton is displayed.
	 */
	get skeletonDelay() {
		if (Number.isFinite(this._wjSkeletonDelayOverride)) return this._wjSkeletonDelayOverride;

		const v = this.getAttribute('skeleton-delay');
		const n = (v === null || v === undefined) ? NaN : Number(v);
		if (Number.isFinite(n)) return n;

		if (Number.isFinite(this.skeletonDelayMs)) return this.skeletonDelayMs;

		return 150;
	}

	/**
	 * Retrieves the minimum duration for the skeleton animation.
	 * The method checks for an internally stored finite value. If unavailable,
	 * it retrieves the value from the 'skeleton-min-duration' attribute,
	 * converts it to a number if possible, and uses it. If neither is valid,
	 * a default duration of 300 is returned.
	 * @returns {number} The minimum duration for the skeleton animation in milliseconds.
	 */
	get skeletonMinDuration() {
		if (Number.isFinite(this._wjSkeletonMinDurationOverride)) return this._wjSkeletonMinDurationOverride;

		const v = this.getAttribute('skeleton-min-duration');
		const n = (v === null || v === undefined) ? NaN : Number(v);
		if (Number.isFinite(n)) return n;

		return 300;
	}

	/**
	 * Sets the minimum duration for the skeleton state. If the provided value is null, undefined, or an empty string,
	 * the override for the minimum duration is removed.
	 * @param {string|number|null|undefined} value The minimum duration to be set for the skeleton state. It can be a numeric value, string representation of a number, or null/undefined to reset the value.
	 */
	set skeletonMinDuration(value) {
		if (value === null || value === undefined || value === '') {
			delete this._wjSkeletonMinDurationOverride;
			this.removeAttribute('skeleton-min-duration');
			return;
		}
		const n = Number(value);
		if (Number.isFinite(n)) {
			this._wjSkeletonMinDurationOverride = n;
			this.setAttribute('skeleton-min-duration', String(n));
		}
	}

	/**
	 * Sets or removes the 'skeleton' attribute based on the provided value.
	 * @param {boolean} value A boolean value indicating whether to set ('true') or remove ('false') the 'skeleton' attribute.
	 */
	set skeleton(value) {
		if (value) this.setAttribute('skeleton', '');
		else this.removeAttribute('skeleton');
	}

	/**
	 * Checks if the 'skeleton' attribute is present on the element.
	 * @returns {boolean} True if the 'skeleton' attribute exists, false otherwise.
	 */
	get skeleton() {
		return this.hasAttribute('skeleton');
	}

	/**
	 * Sets the delay for the skeleton loading indicator.
	 * @param {string|number|null|undefined} value The delay value to be set. Accepts a numerical value,
	 * a string that can be converted to a number, null, or undefined.
	 * If null or undefined is provided, the skeleton delay will be cleared.
	 */
	set skeletonDelay(value) {
		if (value === null || value === undefined || value === '') {
			delete this._wjSkeletonDelayOverride;
			this.removeAttribute('skeleton-delay');
			return;
		}
		const n = Number(value);
		if (Number.isFinite(n)) {
			this._wjSkeletonDelayOverride = n;
			this.setAttribute('skeleton-delay', String(n));
		}
	}

	/**
	 * Retrieves the delay value used for skeleton loading.
	 * @returns {number} The delay value for the skeleton loader.
	 */
	get skeletonDelayValue() {
		return this.skeletonDelay;
	}

	/**
	 * Lifecycle method invoked when the component is connected to the DOM.
	 */
	connectedCallback() {
		if (this.#moving) {
			this.#moving = false;
			return;
		}
		if (this.#isRendering) return;

		this.#prepareUpdate();
		this.#originalVisibility ??= {
			value: this.style.visibility,
			priority: this.style.getPropertyPriority('visibility'),
		};
		this.style.visibility = 'hidden';
		this.#drawingStatus = this.drawingStatuses.ATTACHED;

		try {
			this.setupAttributes?.();
			this.setUpAccessors();
			this.#enqueueUpdate();
		} catch {
			this.stopRenderLoop();
			this.#pristine = true;
			this.#finishUpdate();
			console.error(`Attribute setup failed for <${this.localName}>.`);
		}
	}

	/**
	 * Initializes the component, setting up attributes and rendering.
	 * @param [force] Whether to force initialization.
	 * @returns {Promise<*>} A promise that resolves when initialization is complete.
	 */
	initWjElement = async (force = false) => {
		this.#drawingStatus = this.drawingStatuses.BEGINING;

		this.setupAttributes?.();
		if (this.hasShadowRoot) {
			if (!this.shadowRoot) this.attachShadow({ mode: this.shadowType || 'open', delegatesFocus: this.constructor.delegatesFocus });
		}
		this.setUpAccessors();

		this.#drawingStatus = this.drawingStatuses.START;

		// Adopt component + skeleton styles BEFORE display, so skeleton is visible in Shadow DOM.
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(this.constructor.cssStyleSheet);

		if (this.shadowRoot) {
			const existing = this.shadowRoot.adoptedStyleSheets || [];
			const next = [...existing];

			if (!next.includes(sheet)) next.push(sheet);

			this.shadowRoot.adoptedStyleSheets = next;
		}

		await this.display(force);
	};

	/**
	 * Sets up attributes and event listeners for the component.
	 * This method retrieves all custom events defined for the component
	 * and adds event listeners for each of them. When an event is triggered,
	 * it calls the corresponding method on the host element.
	 */
	setupAttributes() {
		// Keď neaký element si zadefinuje funkciu "setupAttributes" tak sa obsah tejto funkcie nezavolá

		let allEvents = WjElementUtils.getEvents(this);
		allEvents.forEach((customEvent, domEvent) => {
			this.addEventListener(domEvent, (e) => {
				this.getRootNode().host[customEvent]?.();
			});
		});
	}

	/**
	 * Hook for extending behavior before disconnecting the component.
	 */
	beforeDisconnect() {
		// Hook for extending behavior before disconnecting
	}

	/**
	 * Hook for extending behavior after disconnecting the component.
	 */
	afterDisconnect() {
		// Hook for extending behavior after disconnecting
	}

	/**
	 * Hook for extending behavior before redrawing the component.
	 */
	beforeRedraw() {
		// Hook for extending behavior before redrawing
	}

	/**
	 * Cleans up resources and event listeners for the component.
	 */
	componentCleanup() {
		// Hook for cleaning up the component
	}

	/**
	 * Lifecycle method invoked when the component is disconnected from the DOM.
	 */
	disconnectedCallback() {
		// Moving a node with append() fires both callbacks after insertion into the new parent.
		// Keep the pending frame, hooks and updateComplete together across that pair.
		if (this.isConnected && (this.#isRendering || this.#updatePending || this.rafId !== null)) {
			this.#moving = true;
			return;
		}

		// Invalidate outstanding hooks before the same instance can be mounted again.
		this.#renderId++;
		this.stopRenderLoop();
		this.#isRendering = false;
		if (this.#updatePending) this.#finishUpdate();

		// Before the first commit the host may still own its original light DOM.
		this.#endSkeleton(!this.#isAttached);
		if (this.#isAttached) {
			this.beforeDisconnect?.();
			this.context.replaceChildren();
			this.afterDisconnect?.();
			this.#isAttached = false;
		}

		this.#drawingStatus = this.drawingStatuses.DISCONNECTED;

		this.componentCleanup();
	}

	/**
	 * Keep one promise for the entire batch, including refreshes requested from a hook.
	 * Replacing a pending resolver would leave earlier callers waiting indefinitely.
	 */
	#prepareUpdate() {
		if (this.#updatePending) return;
		this.#updatePending = true;
		this.updateComplete = new Promise((resolve, reject) => {
			this.finisPromise = resolve;
			this.rejectPromise = reject;
		});
	}

	/** Restore the previous declaration only while the temporary connection style is still in place. */
	#restoreVisibility() {
		if (this.#originalVisibility === null) return;
		const { value, priority } = this.#originalVisibility;
		this.#originalVisibility = null;

		if (this.style.visibility === 'hidden' && !this.style.getPropertyPriority('visibility')) {
			this.style.setProperty('visibility', value, priority);
		}
	}

	/**
	 * Release temporary skeleton sizing without overwriting later application styles.
	 * @param {boolean} restoreContent Restore the previous nodes when the new view did not commit.
	 */
	#endSkeleton(restoreContent) {
		if (!this.#skeletonState) return;
		const { context, content, styles } = this.#skeletonState;
		this.#skeletonState = null;
		for (const { name, temporary, value, priority } of styles) {
			if (this.style[name] === temporary && !this.style.getPropertyPriority(name)) {
				this.style.setProperty(name, value, priority);
			}
		}
		if (restoreContent) context.replaceChildren(...content);
	}

	/** Resolve the lifecycle barrier even after a handled error so routing and retries can continue. */
	#finishUpdate() {
		this.#restoreVisibility();
		this.#updatePending = false;
		this.finisPromise();
	}

	/** Coalesce requests before a frame and defer requests made during an active render. */
	#enqueueUpdate() {
		this.#pristine = false;
		if (this.#isRendering || this.rafId !== null) return;
		this.rafId = requestAnimationFrame(() => this.#refresh());
	}

	/**
	 * Lifecycle method invoked when an observed attribute changes.
	 * @param name The name of the attribute that changed.
	 * @param old The old value of the attribute.
	 * @param newName The new value of the attribute.
	 */
	attributeChangedCallback(name, old, newName) {
		if (old !== newName) this.#enqueueUpdate();
	}

	/**
	 * Request a render and expose its completion through updateComplete.
	 * @returns {void}
	 */
	refresh() {
		this.#prepareUpdate();
		this.#enqueueUpdate();
	}

	/** Only the latest render may finish the batch or release the next pending request. */
	async #refresh() {
		const renderId = ++this.#renderId;
		this.rafId = null;
		this.#pristine = true;
		this.#isRendering = true;

		try {
			if (this.#isAttached) {
				this.beforeRedraw?.();
				this.beforeDisconnect?.();
				this.afterDisconnect?.();
			}
			await this.initWjElement(true);
		} catch {
			if (renderId === this.#renderId && this.isConnected) {
				this.#drawingStatus = this.#isAttached ? this.drawingStatuses.DONE : this.drawingStatuses.ATTACHED;
			}
			// A rejected application hook may contain a complete API response.
			console.error(`Render failed for <${this.localName}>.`);
		} finally {
			if (renderId === this.#renderId) {
				this.#isRendering = false;
				if (this.#pristine) this.#finishUpdate();
				else this.#enqueueUpdate();
			}
		}
	}

	/**
	 * Stops the current render loop if it is running by canceling the requestAnimationFrame.
	 * @returns {void} This method does not return a value.
	 */
	stopRenderLoop() {
		if (this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
	}

	/**
	 * Displays the component's content, optionally forcing a re-render.
	 * @param [force] Whether to force a re-render.
	 * @returns A promise that resolves when the display is complete.
	 */
	display(force = false) {
		this.template = this.constructor.customTemplate || document.createElement('template');

		// Build the next context offscreen
		const nextContext = document.createDocumentFragment();
		nextContext.append(this.template.content.cloneNode(true));

		// Check permission/noShow before DOM swap
		if (this.noShow || (this.isPermissionCheck && !Permissions.isPermissionFulfilled(this.permission))) {
			this.remove();
			return Promise.resolve();
		}

		const renderId = this.#renderId;
		const liveContext = this.hasShadowRoot ? this.shadowRoot : this;
		let skeletonTimer = null;
		let renderFinished = false;
		let skeletonShownAt = null;

		const clearSkeletonTimer = () => {
			if (skeletonTimer) {
				clearTimeout(skeletonTimer);
				skeletonTimer = null;
			}
		};

		const buildSkeletonFragment = async () => {
			const slotted = this.querySelector('[slot="skeleton"]');

			if (slotted) {
				if (this.hasShadowRoot) {
					const frag = document.createDocumentFragment();
					const slot = document.createElement('slot');
					slot.name = 'skeleton';
					frag.append(slot);
					return frag;
				}

				const frag = document.createDocumentFragment();
				frag.append(slotted.cloneNode(true));
				return frag;
			}

			const frag = document.createDocumentFragment();

			let skel = this.renderSkeleton?.(WjElementUtils.getAttributes(this));

			if (skel instanceof Promise || skel?.constructor?.name === 'Promise') {
				skel = await skel;
			}

			if (skel === null || skel === undefined) return null;

			let node;

			if (skel instanceof HTMLElement || skel instanceof DocumentFragment) {
				node = skel;
			} else {
				const t = document.createElement('template');
				t.innerHTML = skel;
				node = t.content.cloneNode(true);
			}
			frag.append(node);
			return frag;
		};

		const showSkeleton = async () => {
			if (renderFinished || renderId !== this.#renderId) return;
			if (!this.hasAttribute('skeleton')) return;

			const frag = await buildSkeletonFragment();
			if (!frag || renderFinished || renderId !== this.#renderId || !this.hasAttribute('skeleton')) return;

			const styles = [];
			const computed = getComputedStyle(this);
			for (const [name, initial, temporary] of [['display', 'inline', 'block'], ['width', '0px', '100%']]) {
				if (computed[name] !== initial) continue;
				styles.push({ name, temporary, value: this.style[name], priority: this.style.getPropertyPriority(name) });
				this.style[name] = temporary;
			}
			this.#skeletonState = { context: liveContext, content: Array.from(liveContext.childNodes), styles };
			liveContext.replaceChildren(frag);

			skeletonShownAt = performance.now();

			this.dispatchEvent(new CustomEvent('wj-skeleton:show', {
				detail: { delay: this.skeletonDelay },
				bubbles: true,
				composed: true,
			}));
			if (this.hasAttribute('debug-skeleton')) {
				debugger;
			}
		};

		let skeletonPlannedAt;

		if (this.hasAttribute('skeleton')) {
			this.#restoreVisibility();
			skeletonPlannedAt = performance.now();
			skeletonTimer = setTimeout(() => {
				showSkeleton().catch(() => console.error(`Skeleton render failed for <${this.localName}>.`));
			}, this.skeletonDelay);
		}

		return this.#resolveRender(nextContext, renderId)
			.then(async () => {
				renderFinished = true;
				clearSkeletonTimer();
				if (renderId !== this.#renderId) return;

				if (skeletonShownAt === null) {
					const elapsed = skeletonPlannedAt ? (performance.now() - skeletonPlannedAt) : 0;
					this.dispatchEvent(new CustomEvent('wj-skeleton:skip', {
						detail: { reason: 'render-finished-fast', elapsedMs: elapsed, delay: this.skeletonDelay },
						bubbles: true,
						composed: true,
					}));
				} else {
					// Skeleton was shown: enforce minimum visible duration to avoid flashing
					const now = performance.now();
					const visibleFor = now - skeletonShownAt;
					const remaining = this.skeletonMinDuration - visibleFor;
					if (remaining > 0) {
						await new Promise((r) => setTimeout(r, remaining));
					}
				}

				if (renderId !== this.#renderId) return;
				liveContext.replaceChildren(nextContext);
				this.#endSkeleton(false);
				this.#isAttached = true;
				this.#drawingStatus = this.drawingStatuses.DONE;
				if (this.removeClassAfterConnect) {
					this.classList.remove(...this.removeClassAfterConnect);
				}

				if (skeletonShownAt !== null) {
					this.dispatchEvent(new CustomEvent('wj-skeleton:hide', {
						detail: {
							reason: 'render-finished',
							visibleMs: Math.max(this.skeletonMinDuration, performance.now() - skeletonShownAt),
							delay: this.skeletonDelay,
							minDuration: this.skeletonMinDuration,
						},
						bubbles: true,
						composed: true,
					}));
				}

				// A new search can supersede an in-flight afterDraw (e.g. Infinite Scroll).
				this.#isRendering = false;
				if (!this.#pristine) this.#enqueueUpdate();
				await this.afterDraw?.(liveContext, this.store, WjElementUtils.getAttributes(this));
			})
			.finally(() => {
				renderFinished = true;
				clearSkeletonTimer();
				if (renderId !== this.#renderId) return;
				const restore = this.#skeletonState !== null;
				this.#endSkeleton(true);
				if (restore || !this.#isRendering) {
					this.dispatchEvent(new CustomEvent('wj-skeleton:hide', {
						detail: { reason: 'finally' },
						bubbles: true,
						composed: true,
					}));
				}
			});
	}

	/**
	 * Renders the content into the provided target context.
	 * This method handles asynchronous rendering, processes the output from the `draw` method,
	 * and appends the resulting content to the specified target context.
	 * @returns {Promise<void>} A promise that resolves once the render operation is complete and the content is appended to the target context.
	 * @param targetContext
	 */
	async render(targetContext = this.context) {
		this.#drawingStatus = this.drawingStatuses.DRAWING;

		let _draw = this.draw(targetContext, this.store, WjElementUtils.getAttributes(this));

		if (_draw instanceof Promise || _draw?.constructor.name === 'Promise') {
			_draw = await _draw;
		}

		if (_draw === null || _draw === undefined) return;

		let rend = _draw;
		let element;

		if (rend instanceof HTMLElement || rend instanceof DocumentFragment) {
			element = rend;
		} else {
			let inputTemplate = document.createElement('template');
			inputTemplate.innerHTML = rend;
			element = inputTemplate.content.cloneNode(true);
		}

		let rendered = element;

		targetContext.appendChild(rendered);
	}

	/**
	 * Sanitizes a given name by converting it from kebab-case to camelCase.
	 * @param {string} name The name in kebab-case format (e.g., "example-name").
	 * @returns {string} The sanitized name in camelCase format (e.g., "exampleName").
	 * @example
	 * sanitizeName('example-name');
	 * @example
	 * sanitizeName('my-custom-component');
	 */
	sanitizeName(name) {
		let parts = name.split('-');
		return [parts.shift(), ...parts.map((n) => n.charAt(0).toUpperCase() + n.slice(1))].join('');
	}

	/**
	 * Checks if a property on an object has a getter or setter method defined.
	 * @param {object} obj The object on which the property is defined.
	 * @param {string} property The name of the property to check.
	 * @returns {object} An object indicating the presence of getter and setter methods.
	 * @property {Function|null} hasGetter The getter function if it exists, otherwise `null`.
	 * @property {Function|null} hasSetter The setter function if it exists, otherwise `null`.
	 * @example
	 * const obj = {
	 *   get name() { return 'value'; },
	 *   set name(val) { console.log(val); }
	 * };
	 * checkGetterSetter(obj, 'name');
	 * @example
	 * const obj = { prop: 42 };
	 * checkGetterSetter(obj, 'prop');
	 */
	checkGetterSetter(obj, property) {
		let descriptor = Object.getOwnPropertyDescriptor(obj, property);

		if (descriptor) {
			return {
				hasGetter: typeof descriptor.get === 'function' ? descriptor.get : null,
				hasSetter: typeof descriptor.set === 'function' ? descriptor.set : null,
			};
		}

		let proto = Object.getPrototypeOf(obj);
		if (proto) {
			return this.checkGetterSetter(proto, property);
		}

		return { hasGetter: null, hasSetter: null };
	}

	/**
	 * Sets up accessors (getter and setter) for all attributes of the current object.
	 * This method retrieves the attribute names, sanitizes them, and dynamically defines
	 * property accessors for each attribute using `Object.defineProperty`.
	 * @returns {void} This method does not return any value.
	 */
	setUpAccessors() {
		let attrs = this.getAttributeNames();
		attrs.forEach((name) => {
			const sanitizedName = this.sanitizeName(name);
			if (!isDataKey(sanitizedName) || sanitizedName === 'updateComplete') return;

			const { hasGetter, hasSetter } = this.checkGetterSetter(this, sanitizedName);
			if (!hasGetter && !hasSetter && typeof this[sanitizedName] === 'function') return;

			Object.defineProperty(this, sanitizedName, {
				set: hasSetter ?? ((value) => this.setAttribute(name, value)),
				get: hasGetter ?? (() => this.getAttribute(name)),
			});
		});
	}

	/**
	 * Prepare the next view offscreen. Let hook errors propagate to the render lifecycle.
	 * @param {DocumentFragment} targetContext Detached target for the pending content.
	 * @param {number} renderId Identifies the active render across asynchronous hooks.
	 * @returns {Promise<void>}
	 */
	async #resolveRender(targetContext, renderId) {
		this.params = WjElementUtils.getAttributes(this);
		await this.beforeDraw(targetContext, this.store, WjElementUtils.getAttributes(this));
		if (renderId === this.#renderId) await this.render(targetContext);
	}
}

let __esModule = 'true';
export { __esModule, Permissions, WjElementUtils, event };
