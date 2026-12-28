/**
 * Read only fields supplied by the record, including dictionaries without a prototype.
 * @param {object|null|undefined} object Record from the application or API.
 * @param {string|number|symbol} key Requested property.
 * @returns {boolean} Whether the record owns this key.
 */
export function hasOwn(object, key) {
    return object !== null && object !== undefined && Object.prototype.hasOwnProperty.call(object, key);
}

/**
 * Keep prototype names out of generated accessors and traversed data paths.
 * @param {string} key Attribute or path segment.
 * @returns {boolean} Whether the name can be used as a dynamic key.
 */
export function isDataKey(key) {
    return key !== '__proto__' && key !== 'constructor' && key !== 'prototype';
}

/**
 * Return a scalar option field without invoking coercion on nested response objects.
 * @param {object} record API or application option record.
 * @param {string} key Field chosen by the mapping.
 * @returns {string|boolean|number|undefined|null} Display value, including null for a missing selection.
 */
export function optionField(record, key) {
    const value = hasOwn(record, key) ? record[key] : undefined;
    if (value === null || ['string', 'number', 'boolean'].includes(typeof value)) return value;
    return undefined;
}
