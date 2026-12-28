import { getIconLibrary } from '../../utils/icon-library.js';
import { sanitizeSvg } from '../../utils/security.js';
import { safeUrl } from '../../utils/url.js';

// Cache detached, sanitized templates, never instances exposed in a shadow root.
const requests = new Map();
const maxCachedIcons = 512;

/**
 * Reads an SVG data URL without a network request. Legacy utf8 icons can
 * contain literal color hashes and percentage dimensions in the markup.
 * @param {string} url An SVG data URL approved by the icon URL policy.
 * @returns {string} Decoded SVG markup.
 */
function decodeSvg(url) {
    const comma = url.indexOf(',');
    const header = url.slice(0, comma).toLowerCase();
    const data = url.slice(comma + 1);
    if (header.endsWith(';base64')) {
        const bytes = Uint8Array.from(atob(decodeURIComponent(data)), (char) => char.charCodeAt(0));
        return new TextDecoder().decode(bytes);
    }
    return data.trimStart().startsWith('<') ? data : decodeURIComponent(data);
}

/**
 * Applies the same static SVG policy to local, external and embedded icons.
 * @param {string} url Validated icon source.
 * @returns {Promise<SVGElement|null>} Detached template or null for a failed load.
 */
async function loadSvg(url) {
    if (url.slice(0, 5).toLowerCase() === 'data:') {
        return sanitizeSvg(decodeSvg(url));
    }

    const response = await fetch(url);
    if (!response.ok) return null;
    return sanitizeSvg(await response.text());
}

/**
 * Shares requests between identical icons and returns an independent SVG per instance.
 * Failed responses and malformed data URLs leave the icon empty and can be retried.
 * @param {string|URL|null} source Direct source or icon library resolver result.
 * @returns {Promise<SVGElement|null>} A sanitized SVG clone ready to insert.
 */
export async function getSvgContent(source) {
    const url = safeUrl(source, 'icon');
    if (!url) return null;

    let request = requests.get(url);
    if (!request) {
        request = loadSvg(url).catch(() => null);
        if (requests.size >= maxCachedIcons) requests.delete(requests.keys().next().value);
        requests.set(url, request);
    }

    const svg = await request;
    if (!svg && requests.get(url) === request) requests.delete(url);
    return svg?.cloneNode(true) ?? null;
}

/**
 * Resolves an explicit source first, then a named icon in the selected library.
 * All resolver results pass through the same URL policy in getSvgContent.
 * @param {HTMLElement} icon Icon host.
 * @returns {string|URL|null} Candidate source, or null if no icon is available.
 */
export function getUrl(icon) {
    // Keep the original name fallback for a bare token given as src.
    const source = icon.src;
    if (source instanceof URL || (typeof source === 'string' && /[/.]/.test(source))) return source;

    const name = icon.name;
    if (typeof name !== 'string' || !/^[a-z0-9-]+$/i.test(name)) return null;

    const library = getIconLibrary(icon.library ?? 'default');
    try {
        return library?.resolver?.(name, icon.hasAttribute('filled') ? 'filled' : 'outline') ?? null;
    } catch {
        return null;
    }
}
