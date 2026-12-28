import { asHtmlText } from '../utils/dom.js';
import { hasOwn } from '../utils/keys.js';
import { safeUrl } from '../utils/url.js';

const textAttributes = new Set([
    'alt', 'class', 'color', 'datetime', 'dir', 'height', 'id', 'label', 'lang', 'name',
    'placeholder', 'role', 'size', 'slot', 'status', 'tabindex', 'title', 'type', 'value', 'width',
]);
const staticElements = new Set([
    'base', 'embed', 'iframe', 'link', 'meta', 'noembed', 'noframes', 'noscript',
    'object', 'plaintext', 'script', 'style', 'xmp',
]);

/**
 * Parses developer-supplied markup once in an inert template, before binding any row data.
 * @param {string} markup Trusted application template.
 * @returns {HTMLTemplateElement} Unbound template.
 */
export function createTemplate(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    return template;
}

/**
 * Substitutes JSON scalar fields once. Missing or inherited fields render as empty text.
 * @param {string} pattern Text or attribute value from the template.
 * @param {object} item Row data.
 * @returns {string} Plain text with placeholders resolved.
 */
function bindText(pattern, item) {
    return pattern.replace(/{{([^{}]*)}}/g, (match, path) => {
        let value = item;
        for (const key of path.trim().split('.')) {
            if (!hasOwn(value, key)) return '';
            value = value[key];
        }
        return ['string', 'number', 'boolean'].includes(typeof value) ? String(value) : '';
    });
}

/**
 * Maps supported template attributes to the context used by the receiving element.
 * @param {string} tag HTML tag name.
 * @param {string} name Target attribute on the developer's template.
 * @param {string} value Complete value after substitution.
 * @returns {string|null} Attribute value or null to omit this binding.
 */
function attributeValue(tag, name, value) {
    if (textAttributes.has(name) || name.startsWith('aria-') || name.startsWith('data-')) return value;
    if (tag.includes('-') && name.endsWith('-id') && !name.startsWith('on')) return value;
    if (name === 'href' && (tag === 'a' || tag === 'area' || tag.startsWith('wje-'))) {
        return safeUrl(value, 'link');
    }
    if (name === 'src' && tag === 'wje-icon') return safeUrl(value, 'icon');
    if ((name === 'src' && (tag === 'img' || tag === 'wje-img')) || (name === 'loader' && tag === 'wje-img')) {
        return safeUrl(value, 'image');
    }
    // Tooltip accepts HTML. Serialize the row value as a single text node.
    if (name === 'content' && tag === 'wje-tooltip') return asHtmlText(value);
    return null;
}

/**
 * Fills a detached row or fragment without parsing any field as HTML.
 * @param {Element|DocumentFragment} root Clone of the trusted template.
 * @param {object} item Row data.
 */
export function bindTemplate(root, item) {
    const nodes = document.createNodeIterator(root);
    for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
        if (node.nodeType === Node.TEXT_NODE && node.data.includes('{{')) {
            const parent = node.parentElement;
            const plain = !parent || (parent instanceof HTMLElement && !staticElements.has(parent.localName));
            node.data = plain ? bindText(node.data, item) : '';
        }
        if (node.nodeType !== Node.ELEMENT_NODE) continue;

        const plain = node instanceof HTMLElement && !staticElements.has(node.localName);
        for (const attr of Array.from(node.attributes)) {
            if (!attr.value.includes('{{')) continue;
            const value = plain ? attributeValue(node.localName, attr.name, bindText(attr.value, item)) : null;
            if (value === null) node.removeAttributeNode(attr);
            else attr.value = value;
        }
    }
}
