import createDOMPurify from 'dompurify';
import { safeUrl } from './url.js';

// Private instance so host application hooks and configuration cannot change these profiles.
const purifier = createDOMPurify(window);
const htmlOptions = {
    RETURN_DOM_FRAGMENT: true,
    ALLOWED_TAGS: [
        'a', 'abbr', 'b', 'bdi', 'bdo', 'blockquote', 'br', 'caption', 'cite', 'code', 'dd', 'del', 'div',
        'dl', 'dt', 'em', 'figcaption', 'figure', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img',
        'ins', 'kbd', 'li', 'mark', 'ol', 'p', 'pre', 'q', 's', 'samp', 'section', 'small', 'span', 'strong',
        'sub', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'time', 'tr', 'u', 'ul', 'var', 'wbr',
        'wje-badge', 'wje-icon', 'wje-img', 'wje-status',
    ],
    ALLOWED_ATTR: [
        'alt', 'class', 'color', 'colspan', 'datetime', 'dir', 'filled', 'height', 'href', 'label',
        'lang', 'library', 'name', 'role', 'rowspan', 'scope', 'size', 'src', 'title', 'width',
    ],
};
const svgOptions = {
    RETURN_DOM_FRAGMENT: true,
    ALLOW_DATA_ATTR: false,
    ALLOWED_TAGS: [
        'svg', 'circle', 'clipPath', 'defs', 'desc', 'ellipse', 'g', 'line', 'linearGradient', 'marker',
        'mask', 'path', 'pattern', 'polygon', 'polyline', 'radialGradient', 'rect', 'stop', 'symbol',
        'text', 'textPath', 'title', 'tspan', 'use',
    ],
    ALLOWED_ATTR: [
        'class', 'clip-path', 'clip-rule', 'clipPathUnits', 'color', 'cx', 'cy', 'd', 'dx', 'dy',
        'fill', 'fill-opacity', 'fill-rule', 'focusable', 'font-family', 'font-size', 'font-weight',
        'fx', 'fy', 'gradientTransform', 'gradientUnits', 'height', 'href', 'id', 'marker-end',
        'marker-mid', 'marker-start', 'markerHeight', 'markerUnits', 'markerWidth', 'mask',
        'maskContentUnits', 'maskUnits', 'offset', 'opacity', 'orient', 'pathLength', 'patternContentUnits',
        'patternTransform', 'patternUnits', 'points', 'preserveAspectRatio', 'r', 'refX', 'refY', 'role',
        'rx', 'ry', 'shape-rendering', 'spreadMethod', 'stop-color', 'stop-opacity', 'stroke',
        'stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit',
        'stroke-opacity', 'stroke-width', 'text-anchor', 'transform', 'vector-effect', 'viewBox', 'width',
        'x', 'x1', 'x2', 'xlink:href', 'xmlns', 'xmlns:xlink', 'y', 'y1', 'y2',
    ],
};
const svgReferences = new Set(['clip-path', 'mask', 'marker-start', 'marker-mid', 'marker-end']);
const localPaint = /^url\(\s*(['"]?)#[\w.:-]+\1\s*\)$/i;

purifier.addHook('uponSanitizeAttribute', (node, attr) => {
    const { attrName: name, attrValue: value } = attr;
    if (node.namespaceURI === 'http://www.w3.org/2000/svg') {
        if (name === 'href' || name === 'xlink:href') {
            attr.keepAttr = /^#[\w.:-]+$/.test(value);
        } else if (svgReferences.has(name)) {
            attr.keepAttr = value === 'none' || localPaint.test(value);
        } else if (name === 'fill' || name === 'stroke') {
            attr.keepAttr = value === 'none' || localPaint.test(value) ||
                (CSS.supports('color', value) && !value.includes('\\') && !/var\(/i.test(value));
        }
    } else if (name === 'href') {
        attr.keepAttr = node.localName === 'a' && !!safeUrl(value);
    } else if (name === 'src') {
        attr.keepAttr = !!safeUrl(value, node.localName === 'wje-icon' ? 'icon' : 'image');
    } else if (name === 'name') {
        attr.keepAttr = node.localName === 'wje-icon';
    }
});

/**
 * Parse a formatted content string once, without re-parsing the sanitized nodes on insertion.
 * @param {string} markup Rich text from a component's HTML interface.
 * @returns {DocumentFragment} Detached HTML nodes.
 */
export function sanitizeHtml(markup) {
    // Most tooltip labels, including icon names, need no HTML or entity parsing.
    if (typeof markup === 'string' && !markup.includes('<') && !markup.includes('&')) {
        const fragment = document.createDocumentFragment();
        if (markup) fragment.append(markup);
        return fragment;
    }
    const result = purifier.sanitize(markup, htmlOptions);
    return result instanceof DocumentFragment ? result : document.createDocumentFragment();
}

/**
 * Extract one static, self-contained SVG icon and discard all surrounding content.
 * @param {string} markup SVG source from an icon provider.
 * @returns {SVGSVGElement|null} A detached icon for cloning or null for a non-icon response.
 */
export function sanitizeSvg(markup) {
    if (typeof markup !== 'string' || !markup) return null;
    const fragment = purifier.sanitize(markup, svgOptions);
    const svg = fragment?.firstElementChild;
    if (fragment?.childElementCount !== 1 || !(svg instanceof SVGSVGElement)) return null;
    svg.remove();
    return svg;
}
