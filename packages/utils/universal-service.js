import { fetchApi } from './url.js';

export class UniversalService {
    constructor(props = {}) {
        this._store = props.store;
    }

    findByKey = (attrName, key, keyValue) => {
        if (this._store.getState()[attrName] instanceof Array) {
            return this._store.getState()[attrName].find((item) => item[key] === keyValue);
        } else {
            console.warn(` Attribute ${attrName} is not array`);
            return null;
        }
    };

    findById = (attrName, id) => {
        if (this._store.getState()[attrName] instanceof Array) {
            return this._store.getState()[attrName].find((item) => item.id === id);
        } else {
            console.warn(` Attribute ${attrName} is not array`);
            return null;
        }
    };

    findAttributeValue = (attrName) => {
        return this._store.getState()[attrName];
    };

    update = (data, action) => {
        this._store.dispatch(action(data));
    };

    add = (data, action) => {
        this._store.dispatch(action(data));
    };

    /**
     * Sends a JSON request through the active fetch implementation.
     * @param {string} url The request URL.
     * @param {*} data The JSON request body.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} dispatchMethod Whether to dispatch the parsed response data.
     * @param {string} method The HTTP method.
     * @param {AbortSignal|null} signal The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    _request(url, data, action, dispatchMethod, method, signal, options = {}) {
        let headers = { ...options.headers };
        if (!Object.keys(headers).some((name) => name.toLowerCase() === 'content-type')) {
            headers['Content-Type'] = 'application/json';
        }

        let promise = fetchApi(url, {
            method: method,
            ...(data ? { body: JSON.stringify(data) } : {}),
            headers,
            ...(signal ? { signal } : {}),
        }).then(async (response) => {
            if (options.responseType === 'response') return response;
            if (options.responseType !== 'data' && options.responseType !== 'blob') return response.json();

            if (options.responseType === 'blob' && response.ok && !response.headers.get('Content-Type')?.toLowerCase().includes('json')) {
                let disposition = response.headers.get('Content-Disposition') || '';
                let name = disposition.match(/(?:^|;)\s*filename=(?:"([^"]*)"|([^;\r\n]*))/i);
                let filename = (name?.[1] ?? name?.[2])?.trim() || null;
                let encodedName = disposition.match(/(?:^|;)\s*filename\*=UTF-8'[^']*'([^;\r\n]*)/i)?.[1];
                if (encodedName) {
                    try {
                        filename = decodeURIComponent(encodedName.trim());
                    } catch {
                        // Keep the ordinary filename when the optional encoded name is malformed.
                    }
                }
                let blob = await response.blob();
                signal?.throwIfAborted();

                return { blob, filename };
            }

            let text = await response.text();
            signal?.throwIfAborted();
            let parsed = null;
            if (text) {
                try {
                    parsed = JSON.parse(text);
                } catch {
                    let error = new Error(`HTTP ${response.status}: invalid response`);
                    error.status = response.status;
                    error.response = null;
                    error.warning = false;
                    error.ambiguous = method !== 'GET';
                    throw error;
                }
            }

            let notified = options.notify === true && typeof parsed?.message === 'string' && parsed.message.trim().length > 0
                && (typeof parsed.success === 'boolean' || !response.ok) && typeof globalThis.window?.notify === 'function';
            if (notified) {
                window.notify(parsed.message, true, parsed.warning ? 'WARNING' : response.ok && parsed.success === true);
            }

            if (!response.ok || parsed?.success === false) {
                let error = new Error(parsed?.message || `HTTP ${response.status}`);
                error.status = response.status;
                error.response = parsed;
                error.warning = Boolean(parsed?.warning);
                if (notified) error.notified = true;
                throw error;
            }

            return typeof parsed?.success === 'boolean' ? (parsed.data ?? null) : parsed;
        }).catch((error) => {
            if ((options.responseType === 'data' || options.responseType === 'blob') && !signal?.aborted && error.name !== 'AbortError' && error.status === undefined) {
                error.status = 0;
                error.response = null;
                error.warning = false;
                error.ambiguous = method !== 'GET';
            }
            throw error;
        });

        return this.dispatch(promise, dispatchMethod, action, options.responseType);
    }

    /**
     * Sends a PUT request.
     * @param {string} url The request URL.
     * @param {*} data The JSON request body.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} [dispatchMethod] Whether to dispatch the response data.
     * @param {AbortSignal|null} [signal] The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    put(url, data, action, dispatchMethod = true, signal = null, options = {}) {
        return this._request(url, data, action, dispatchMethod, 'PUT', signal, options);
    }

    /**
     * Sends a POST request.
     * @param {string} url The request URL.
     * @param {*} data The JSON request body.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} [dispatchMethod] Whether to dispatch the response data.
     * @param {AbortSignal|null} [signal] The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    post(url, data, action, dispatchMethod = true, signal = null, options = {}) {
        return this._request(url, data, action, dispatchMethod, 'POST', signal, options);
    }

    /**
     * Sends a DELETE request.
     * @param {string} url The request URL.
     * @param {*} data The JSON request body.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} [dispatchMethod] Whether to dispatch the response data.
     * @param {AbortSignal|null} [signal] The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    delete(url, data, action, dispatchMethod = true, signal = null, options = {}) {
        return this._request(url, data, action, dispatchMethod, 'DELETE', signal, options);
    }

    /**
     * Sends a GET request.
     * @param {string} url The request URL.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} [dispatchMethod] Whether to dispatch the response data.
     * @param {AbortSignal|null} [signal] The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    get(url, action, dispatchMethod = true, signal = null, options = {}) {
        return this._request(url, null, action, dispatchMethod, 'GET', signal, options);
    }

    /**
     * Sends a PATCH request.
     * @param {string} url The request URL.
     * @param {*} data The JSON request body.
     * @param {Function|null} action The optional store action creator.
     * @param {boolean} [dispatchMethod] Whether to dispatch the response data.
     * @param {AbortSignal|null} [signal] The request cancellation signal.
     * @param {object} [options] Optional headers, responseType ('response', 'data' or 'blob'), and notify for data/blob messages.
     * @returns {Promise<*>} JSON, validated envelope data, a blob with filename, or an unread Response.
     */
    patch(url, data, action, dispatchMethod = true, signal = null, options = {}) {
        return this._request(url, data, action, dispatchMethod, 'PATCH', signal, options);
    }

    /**
     * Dispatches the parsed value while preserving legacy envelope handling.
     * @param {Promise<*>} promise The request result.
     * @param {boolean} dispatchMethod Whether to update the store.
     * @param {Function|null} action The store action creator.
     * @param {string} [responseType] The explicitly requested response format.
     * @returns {Promise<*>} The original request result.
     */
    dispatch(promise, dispatchMethod, action, responseType) {
        if (dispatchMethod) {
            return promise
                .then((data) => {
                    this._store.dispatch(action(responseType === 'data' || responseType === 'blob' ? data : data.data));
                    return data;
                })
                .catch((error) => {
                    console.error('Request or store update failed.');
                });
        }
        return promise;
    }

    loadPromise = (
        url,
        action,
        method = 'GET',
        data = '',
        permissionCallBack = () => {
            //
            // No empty function
        }
    ) => {
        return fetchApi(url, {
            method: method,
            body: data,
            headers: {
                'Content-Type': 'application/json',
            },
            async: true,
        })
            .then((response, e) => {
                let permissions = response.headers.get('permissions')?.split(',');
                permissionCallBack(permissions);

                if (response.ok) {
                    return response.json();
                } else {
                    throw response.json();
                }
            })
            .then((responseData) => {
                this._store.dispatch(action(responseData));
                return responseData;
            });
    };

    loadOnePromise = (url, action) => {
        return fetchApi(url, {
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((response) => {
            const responseData = response.json();
            if (action) {
                this._store.dispatch(action(responseData));
            }
            return responseData;
        });
    };
}
