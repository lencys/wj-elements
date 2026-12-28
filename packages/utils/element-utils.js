import { asHtmlText } from './dom.js';
import { isDataKey } from './keys.js';
import { safeUrl } from './url.js';

const apiAttributes = new Set(['action', 'formaction', 'url', 'upload-url', 'poster']);
const urlAttributes = new Set(['href', 'src', 'loader', ...apiAttributes]);

/**
 * Resolve plain component attributes separately from addresses and application behavior.
 * @param {string} key Attribute name supplied by the caller.
 * @param {*} value Data to apply to the control.
 * @param {string} [tag] Target component, when known.
 * @returns {string|null} Attribute value, or null for unsupported attributes.
 */
function attributeValue(key, value, tag) {
    const name = key.toLowerCase();
    if (!/^[a-z_][a-z0-9_.-]*$/.test(name) || !isDataKey(name) || name.startsWith('on')) return null;
    if (['style', 'srcdoc', 'srcset', 'ping', 'is', 'nonce', 'data', 'codebase', 'background'].includes(name)) return null;
    if (name === 'href') return safeUrl(value);
    if (name === 'src' || name === 'loader') return safeUrl(value, tag === 'wje-icon' ? 'icon' : 'image');
    if (apiAttributes.has(name)) return safeUrl(value, 'api');
    return String(value);
}

export class WjElementUtils {
    /**
     * Apply supported data attributes to an existing application control.
     * @param element : HTMLElement - The element value.
     * @param object : Object - The object value.
     */
    static setAttributesToElement(element, object) {
        Object.entries(object).forEach(([key, value]) => {
            const attr = attributeValue(key, value, element.localName);
            if (attr !== null) element.setAttribute(key, attr);
            else if (urlAttributes.has(key.toLowerCase())) element.removeAttribute(key);
        });
    }

    /**
     * This function gets the attributes from an element.
     * @param {string|HTMLElement} el The element or selector to retrieve attributes from.
     * @returns {object} - An object containing the element's attributes as key-value pairs.
     */
    static getAttributes(el) {
        if (typeof el === 'string') el = document.querySelector(el);

        return Object.fromEntries(Array.from(el.attributes)
            .filter((a) => !a.name.startsWith('@') && isDataKey(a.name))
            .map((a) => [
                a.name
                    .split('-')
                    .map((s, i) => {
                        if (i !== 0) {
                            return s.charAt(0).toUpperCase() + s.slice(1);
                        } else {
                            return s;
                        }
                    })
                    .join(''),
                a.value,
            ]));
    }

    /**
     * This function gets the events from an element.
     * @param {string|HTMLElement} el The element or selector to retrieve events from.
     * @returns {Map<any, any>} - The map value.
     */
    static getEvents(el) {
        if (typeof el === 'string') el = document.querySelector(el);

        return Array.from(el.attributes)
            .filter((a) => a.name.startsWith('@wje'))
            .map((a) => [a.name.substring(3).split('-').join(''), a.value])
            .reduce((acc, attr) => {
                acc.set(attr[0], attr[1]);
                return acc;
            }, new Map());
    }

    /**
     * Serialize supported component attributes for a double-quoted HTML template.
     * @param {object} object The object to convert.
     * @returns {string} - The string value.
     */
    static attributesToString(object) {
        return Object.entries(object)
            .map(([key, value]) => {
                const attr = attributeValue(key, value);
                return attr === null ? null : `${key}="${asHtmlText(attr).replace(/"/g, '&quot;')}"`;
            })
            .filter(Boolean)
            .join(' ');
    }

    /**
     * This function checks if the slot exists.
     * @param {string|HTMLElement} el The element or selector to check for slots.
     * @param slotName The slot name to check for.
     * @returns {boolean} - The boolean value.
     */
    static hasSlot(el, slotName = null) {
        let selector = slotName ? `[slot="${slotName}"]` : '[slot]';

        return el.querySelectorAll(selector).length > 0 ? true : false;
    }

    /**
     * This function checks if the slot has content.
     * @param {string|HTMLElement} el The element or selector to check for slot content
     * @param slotName The slot name to check for.
     * @returns {boolean} - The boolean value.
     */
    static hasSlotContent(el, slotName = null) {
        let slotElement = el.querySelector(`slot`);
        if (slotName) {
            slotElement = el.querySelector(`slot[name="${slotName}"]`);
        }

        if (slotElement) {
            const assignedElements = slotElement.assignedElements();
            return assignedElements.length > 0;
        }

        return false;
    }

    /**
     * This function converts a string to a boolean.
     * @param {string | object} value The value to convert to a boolean. If the value is a boolean, it will be returned as is.
     * @returns {boolean} - The boolean value.
     */
    static stringToBoolean(value) {
        if (typeof value === 'boolean') return value;

        return !['false', '0', 0].includes(value);
    }
}
