---
title: API Index
---

import APIList from '@components/page/api/APIList';

<head>
  <title>API index | WebJET Elements</title>
  <meta
    name="description"
    content="Explore the properties, methods, events and CSS custom properties exposed by WebJET Elements."
  />
</head>

Each [WebJET component](/components) consists of one or more [custom elements](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements). Each element in turn can make its properties, methods, events and custom CSS properties available.

### HTTP requests through UniversalService

Components extending `WJElement` access the service as `this.service`. Methods return parsed JSON by default. The final optional object adds headers and selects response handling; existing arguments and default behavior remain unchanged.

```js
get(url, action, dispatchMethod = true, signal = null, options = {})
post(url, data, action, dispatchMethod = true, signal = null, options = {})
put(url, data, action, dispatchMethod = true, signal = null, options = {})
patch(url, data, action, dispatchMethod = true, signal = null, options = {})
delete(url, data, action, dispatchMethod = true, signal = null, options = {})
```

`options.headers` is a plain object that adds to the default `Content-Type: application/json` and can replace a header with the same name. With `dispatchMethod: true`, the `data` and `blob` modes pass the parsed result to the store action. Use `dispatchMethod: false` to consume the result directly, including when requesting the raw `response`:

- `response` returns the original `Response` without reading its body. The caller handles its HTTP status and body.
- `data` reads JSON or returns `null` for an empty response. An envelope with a boolean `success` returns its `data`; a standalone DTO, page or array is preserved.
- `blob` returns `{ blob, filename }` for a successful response without a JSON Content-Type. The filename is decoded from `Content-Disposition`, or is `null` when absent. JSON responses are processed like `data` mode.

```js
const data = await this.service.patch(url, values, null, false, controller.signal, {
  headers: { 'If-Match': String(version) },
  responseType: 'data',
});
```

With `dispatchMethod: false`, `data` and `blob` modes reject unsuccessful HTTP statuses and JSON replies with `success: false`. Errors include `status`, `response` and `warning`. Invalid JSON and network failures have `ambiguous: true` for methods other than GET: the write may have completed without a usable response. The service never retries automatically. `AbortSignal` cancels the request and rejects a body that finishes after cancellation; `AbortError` is preserved.

With `dispatchMethod: true`, the store path keeps its existing error handling: the service logs the error with `console.error` and resolves to `undefined`. Use `dispatchMethod: false` when the component needs to handle errors with `try/catch`.

Without these modes, existing JSON handling, store dispatch and HTTP error behavior remain unchanged. The service does not interpret domain enums, permissions or retry decisions.

### Notifications from server responses

Since **0.11.0**, `options.notify: true` enables notifications in `data` and `blob` modes. The service
calls the host application's existing `window.notify(message, true, type)` when JSON contains a
non-blank string `message` and a boolean `success`, or the HTTP status indicates failure. Importing
WJ Elements does not register `window.notify`. If the function is unavailable, the service processes
the response without a notification.

| Response | Third argument of `window.notify` |
| --- | --- |
| `warning: true`, including `success: false` | `'WARNING'` |
| Successful HTTP status and `success: true` | `true` |
| Unsuccessful HTTP status or `success: false` | `false` |

A notification does not change the request result: a successful envelope returns `data` or `null`,
and a failure remains a failure. If the service already displayed the error, it adds
`error.notified: true`. Check this flag in your error handler to avoid showing the same message twice:

```js
try {
  const data = await this.service.patch(url, values, null, false, controller.signal, {
    responseType: 'data',
    notify: true,
  });
  // Continue with the parsed data.
} catch (error) {
  if (error.name === 'AbortError') return;
  if (!error.notified && typeof window.notify === 'function') {
    window.notify(error.message, true, error.warning ? 'WARNING' : false);
  }
  // Handle the form's error state here; do not automatically retry the operation.
}
```

The service stays silent without `notify: true`. The option has no effect on default JSON handling
or `response` mode. Successful binary exports, empty responses, blank messages and successful DTOs
without a boolean `success` do not trigger notifications. Invalid JSON, network failures and cancelled
requests also have no server notification. The `dispatchMethod: true` rule described above still
applies with `notify`.

Each button loads a local JSON file. In both `data` and `blob` modes, the example's `window.notify` function
shows one message using `wje-toast`. Disable notifications to see the result only below the buttons.
The `blob` mode controls how the response is read. The API URL must use HTTP or HTTPS.

To run the example locally, save `index.html` and all three JSON files from the tabs in the same folder
and open the page through a local web server.

import Notifications from '@site/static/usage/v1/universal-service/notifications/index.md';

<Notifications />

### Response handling examples

Use `response` mode when you need to inspect the status or headers before reading the body. The service neither reads the body nor rejects HTTP errors; the following example performs these steps in the calling component and also handles an empty `204` response.

```js
const response = await this.service.get(url, null, false, null, {
  responseType: 'response',
});
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const etag = response.headers.get('ETag');
const data = response.status === 204 ? null : await response.json();
```

Use `blob` mode for exports, for example. It does not download a file automatically; it provides the bytes and filename for further processing. This example distinguishes a binary file from JSON that the endpoint may return instead. Without a `Content-Disposition` header, the filename is `null` and the caller chooses it.

```js
const result = await this.service.get(exportUrl, null, false, null, {
  responseType: 'blob',
});
if (result?.blob instanceof Blob) {
  console.log({ filename: result.filename, size: result.blob.size, type: result.blob.type });
} else {
  console.log('JSON response:', result);
}
```

<APIList sidebar={require('@site/sidebars.js').default} />
