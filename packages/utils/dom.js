/**
 * Make an icon without parsing its name, size or slot as markup.
 * @param {string} name Icon name for the registered resolver.
 * @param {{ size?: string, slot?: string }} [options] Icon size and slot.
 * @returns {HTMLElement} Detached icon.
 */
export function createIcon(name, { size, slot } = {}) {
    const icon = document.createElement('wje-icon');
    icon.setAttribute('name', name);
    if (size) icon.setAttribute('size', size);
    if (slot) icon.slot = slot;
    return icon;
}

/**
 * Serialize literal text for a component attribute that accepts formatted HTML.
 * @param {string} value Plain text.
 * @returns {string} HTML serialization of a text node.
 */
export function asHtmlText(value) {
    const span = document.createElement('span');
    span.textContent = value;
    return span.innerHTML;
}

const controlAttributes = new Set([
    'accept', 'autocapitalize', 'autocomplete', 'autocorrect', 'autofocus', 'capture', 'checked',
    'cols', 'dir', 'dirname', 'disabled', 'enterkeyhint', 'height', 'id', 'inputmode', 'lang', 'list',
    'max', 'maxlength', 'min', 'minlength', 'multiple', 'name', 'pattern', 'placeholder', 'readonly',
    'required', 'rows', 'size', 'spellcheck', 'step', 'tabindex', 'title', 'type', 'width', 'wrap',
]);

/**
 * Copy native field constraints and accessibility metadata. The component sets its own value.
 * @param {HTMLElement} host WJ form control.
 * @param {HTMLInputElement|HTMLTextAreaElement} control Native field inside the shadow root.
 */
export function copyControlAttributes(host, control) {
    for (const { name, value } of host.attributes) {
        if (controlAttributes.has(name) || name.startsWith('aria-') || name.startsWith('data-')) {
            control.setAttribute(name, value);
        }
    }
}
