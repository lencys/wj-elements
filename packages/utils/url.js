const rasterTypes = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif', 'image/bmp', 'image/x-icon']);

/**
 * Validate the browser's interpretation of a URL but keep relative paths and encoded data intact.
 * @param {string|URL} value Address to check.
 * @param {'link'|'image'|'icon'|'api'} [context] Destination that will consume the address.
 * @returns {string|null} Trimmed address, or null when the destination does not accept it.
 */
export function safeUrl(value, context = 'link') {
    const source = value instanceof URL ? value.href : typeof value === 'string' ? value.trim() : '';
    if (!source) return null;

    let url;
    try {
        url = new URL(source, globalThis.document?.baseURI || 'https://localhost/');
    } catch {
        return null;
    }
    if (url.username || url.password) return null;
    if (url.protocol === 'https:' || url.protocol === 'http:') return source;
    if (context === 'link' && (url.protocol === 'mailto:' || url.protocol === 'tel:')) return source;
    if (context !== 'icon' && context !== 'image') return null;
    if (url.protocol === 'blob:') return source;
    if (url.protocol !== 'data:') return null;

    const comma = source.indexOf(',');
    if (comma < 0) return null;
    const type = source.slice(5, comma).split(';')[0].toLowerCase();
    const allowed = context === 'icon' ? type === 'image/svg+xml' : rasterTypes.has(type);
    return allowed ? source : null;
}

/**
 * Set or clear a URL attribute, including when a previously valid value is replaced.
 * @param {Element} element Link or image receiving the address.
 * @param {string} name Native attribute receiving the URL.
 * @param {string|URL|null} value Address to assign.
 * @param {'link'|'image'|'icon'|'api'} [context] Destination type.
 */
export function setUrlAttribute(element, name, value, context = 'link') {
    const address = safeUrl(value, context);
    if (address === null) element.removeAttribute(name);
    else element.setAttribute(name, address);
}

/**
 * Reject unsupported endpoints before the request body is passed to the active fetch implementation.
 * @param {string|URL} url HTTP(S) or relative endpoint.
 * @param {object} [options] Request options forwarded unchanged.
 * @returns {Promise<Response>} The fetch response.
 */
export function fetchApi(url, options) {
    const address = safeUrl(url, 'api');
    if (!address) return Promise.reject(new TypeError('Invalid API URL'));
    return options === undefined ? fetch(address) : fetch(address, options);
}
