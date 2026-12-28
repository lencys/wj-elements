import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';

import { UniversalService } from '../../packages/utils/universal-service.js';

const originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');

afterEach(() => {
  mock.restoreAll();
  if (originalWindow) Object.defineProperty(globalThis, 'window', originalWindow);
  else delete globalThis.window;
});

test('existing GET signature returns JSON and forwards the AbortSignal', async () => {
  const controller = new AbortController();
  const payload = { content: [{ id: 'questionnaire' }] };
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json(payload));
  const service = new UniversalService();

  assert.deepEqual(await service.get('/api/items', null, false, controller.signal), payload);
  assert.deepEqual(fetch.mock.calls[0].arguments, [
    '/api/items',
    { method: 'GET', headers: { 'Content-Type': 'application/json' }, signal: controller.signal },
  ]);
});

test('existing default store dispatch receives only the envelope data', async () => {
  const payload = { success: true, data: { id: 'created' } };
  const actions = [];
  mock.method(globalThis, 'fetch', async () => Response.json(payload));
  const service = new UniversalService({ store: { dispatch: (action) => actions.push(action) } });
  const action = (data) => ({ type: 'items', data });

  assert.deepEqual(await service.post('/api/items', { name: 'Test' }, action), payload);
  assert.deepEqual(actions, [{ type: 'items', data: { id: 'created' } }]);
});

test('all existing write signatures retain their method and JSON body', async () => {
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  const service = new UniversalService();
  const data = { name: 'Test' };

  for (const method of ['post', 'put', 'patch', 'delete']) {
    assert.deepEqual(await service[method]('/api/items', data, null, false), { success: true });
  }

  assert.deepEqual(fetch.mock.calls.map(({ arguments: [, options] }) => options),
    ['POST', 'PUT', 'PATCH', 'DELETE'].map((method) => ({
      method,
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    })),
  );
});

test('optional headers and raw response work for GET and every write method', async () => {
  const responses = [];
  const fetch = mock.method(globalThis, 'fetch', async () => {
    const response = Response.json({ version: 8 });
    responses.push(response);
    return response;
  });
  const service = new UniversalService();
  const controller = new AbortController();
  const headers = Object.freeze({ 'If-Match': '7', 'X-Language': 'sk-sk', 'Content-Type': 'application/custom+json' });
  const options = Object.freeze({ headers, responseType: 'response' });

  for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
    const response = method === 'get'
      ? await service.get('/api/items', null, false, controller.signal, options)
      : await service[method]('/api/items', { title: 'Test' }, null, false, controller.signal, options);

    assert.equal(response, responses.at(-1));
    assert.equal(response.bodyUsed, false);
    assert.deepEqual(await response.json(), { version: 8 });
  }

  for (const { arguments: [, request] } of fetch.mock.calls) {
    assert.deepEqual(request.headers, headers);
    assert.equal(request.signal, controller.signal);
    assert.equal(request.responseType, undefined);
  }
});

test('custom Content-Type overrides the default regardless of casing and survives shell header merging', async () => {
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json({ success: true }));
  const service = new UniversalService();

  for (const name of ['content-type', 'cOnTeNt-TyPe']) {
    const headers = Object.freeze({ [name]: 'application/custom+json', 'If-Match': '7' });
    const options = Object.freeze({ headers });

    await service.post('/api/items', { title: 'Test' }, null, false, null, options);

    const request = fetch.mock.calls.at(-1).arguments[1];
    const mergedHeaders = new Headers({ ...request.headers, 'X-Original-Path': '/items' });
    assert.equal(mergedHeaders.get('Content-Type'), 'application/custom+json');
    assert.equal(mergedHeaders.get('If-Match'), '7');
    assert.deepEqual(request.headers, headers);
    assert.notEqual(request.headers, headers);
  }
});

test('raw response retains an empty 204 without parsing JSON', async () => {
  const response = new Response(null, { status: 204 });
  mock.method(globalThis, 'fetch', async () => response);
  const service = new UniversalService();

  const result = await service.put('/api/collaborators', {}, null, false, null, { responseType: 'response' });

  assert.equal(result, response);
  assert.equal(result.status, 204);
  assert.equal(result.bodyUsed, false);
  assert.equal(await result.text(), '');
});

test('raw response preserves export bytes and Content-Disposition', async () => {
  const bytes = new Uint8Array([80, 75, 3, 4, 0, 255]);
  const response = new Response(bytes, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename="results.xlsx"',
    },
  });
  mock.method(globalThis, 'fetch', async () => response);
  const service = new UniversalService();

  const result = await service.get('/api/export', null, false, null, { responseType: 'response' });

  assert.equal(result.headers.get('Content-Disposition'), 'attachment; filename="results.xlsx"');
  const blob = await result.blob();
  assert.deepEqual(new Uint8Array(await blob.arrayBuffer()), bytes);
});

test('raw response preserves 409 and 412 for the caller while legacy JSON errors stay unchanged', async () => {
  let status = 409;
  mock.method(globalThis, 'fetch', async () => Response.json({ message: 'Conflict' }, { status }));
  const service = new UniversalService();

  for (status of [409, 412]) {
    const result = await service.patch('/api/content', {}, null, false, null, { responseType: 'response' });
    assert.equal(result.ok, false);
    assert.equal(result.status, status);
    assert.deepEqual(await result.json(), { message: 'Conflict' });
    assert.deepEqual(await service.patch('/api/content', {}, null, false), { message: 'Conflict' });
  }
});

test('raw response leaves malformed content untouched and network failures still reject', async () => {
  const networkError = new TypeError('Network unavailable');
  let reject = false;
  mock.method(globalThis, 'fetch', async () => {
    if (reject) throw networkError;
    return new Response('{invalid', { headers: { 'Content-Type': 'application/json' } });
  });
  const service = new UniversalService();

  const result = await service.get('/api/receipt', null, false, null, { responseType: 'response' });
  assert.equal(result.status, 200);
  assert.equal(await result.text(), '{invalid');

  reject = true;
  await assert.rejects(service.get('/api/items', null, false), (error) => error === networkError);
  await assert.rejects(service.get('/api/items', null, false, null, { responseType: 'response' }), (error) => error === networkError);
});

test('data mode reads DTOs, pages, success envelopes and empty responses', async () => {
  const dto = { id: 'item', type: { key: 'TEXT', value: 'Text' } };
  const page = { content: [dto], totalElements: 1 };
  const responses = [
    Response.json(dto),
    Response.json(page),
    Response.json({ success: true, data: dto }),
    Response.json({ success: true }),
    new Response(null, { status: 204 }),
    new Response(null, { status: 200 }),
  ];
  mock.method(globalThis, 'fetch', async () => responses.shift());
  const service = new UniversalService();

  for (const expected of [dto, page, dto, null, null, null]) {
    assert.deepEqual(await service.get('/api/items', null, false, null, { responseType: 'data' }), expected);
  }
});

test('data mode unwraps only boolean success envelopes without changing domain values', async () => {
  const payload = { success: 'true', data: { type: { key: 'TEXT', value: 'Text' } }, customFields: { success: true } };
  mock.method(globalThis, 'fetch', async () => Response.json(payload));
  const service = new UniversalService();

  assert.deepEqual(await service.get('/api/items', null, false, null, { responseType: 'data' }), payload);
});

test('data mode rejects HTTP and domain errors with response metadata', async () => {
  const cases = [
    { status: 409, data: { message: 'Locked' } },
    { status: 412, data: { message: 'Stale' } },
    { status: 200, data: { success: false, warning: true, message: 'Partial operation' } },
    { status: 404, data: null },
  ];
  mock.method(globalThis, 'fetch', async () => {
    const { status, data } = cases[0];
    return data ? Response.json(data, { status }) : new Response(null, { status });
  });
  const service = new UniversalService();

  while (cases.length) {
    const { status, data } = cases[0];
    await assert.rejects(service.patch('/api/item', {}, null, false, null, { responseType: 'data' }), (error) => {
      assert.ok(error instanceof Error);
      assert.equal(error.status, status);
      assert.deepEqual(error.response, data);
      assert.equal(error.warning, Boolean(data?.warning));
      assert.equal(error.message, data?.message || `HTTP ${status}`);
      assert.equal(error.ambiguous, undefined);
      return true;
    });
    cases.shift();
  }
});

test('data mode marks malformed mutation responses as ambiguous without exposing their body', async () => {
  mock.method(globalThis, 'fetch', async () => new Response('private invalid payload', { status: 200 }));
  const service = new UniversalService();

  await assert.rejects(service.get('/api/item', null, false, null, { responseType: 'data' }), (error) => {
    assert.equal(error.status, 200);
    assert.equal(error.response, null);
    assert.equal(error.ambiguous, false);
    assert.equal(error.message, 'HTTP 200: invalid response');
    return true;
  });
  await assert.rejects(service.post('/api/item', {}, null, false, null, { responseType: 'data' }), (error) => {
    assert.equal(error.status, 200);
    assert.equal(error.ambiguous, true);
    assert.equal(error.message, 'HTTP 200: invalid response');
    return true;
  });
});

test('data and blob modes mark network failures as ambiguous only for mutations', async () => {
  const fetch = mock.method(globalThis, 'fetch', async () => { throw new TypeError('Network unavailable'); });
  const service = new UniversalService();

  for (const responseType of ['data', 'blob']) {
    for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
      const request = method === 'get'
        ? service.get('/api/item', null, false, null, { responseType })
        : service[method]('/api/item', {}, null, false, null, { responseType });
      await assert.rejects(request, (error) => {
        assert.equal(error.status, 0);
        assert.equal(error.response, null);
        assert.equal(error.warning, false);
        assert.equal(error.ambiguous, method !== 'get');
        assert.equal(error.message, 'Network unavailable');
        return true;
      });
    }
  }
  assert.equal(fetch.mock.callCount(), 10);
});

test('data and blob modes preserve AbortError and never retry cancelled requests', async () => {
  const error = new DOMException('Aborted', 'AbortError');
  const fetch = mock.method(globalThis, 'fetch', async () => { throw error; });
  const service = new UniversalService();

  for (const responseType of ['data', 'blob']) {
    await assert.rejects(service.post('/api/item', {}, null, false, null, { responseType }), (result) => result === error);
  }
  assert.equal(error.ambiguous, undefined);
  assert.equal(fetch.mock.callCount(), 2);
});

test('data and blob modes reject a body that finishes after its signal was aborted', async () => {
  const service = new UniversalService();
  let response;
  mock.method(globalThis, 'fetch', async () => response);

  for (const responseType of ['data', 'blob']) {
    const controller = new AbortController();
    let finishBody;
    response = new Response('body');
    response[responseType === 'data' ? 'text' : 'blob'] = () => new Promise((resolve) => { finishBody = resolve; });
    const request = service.get('/api/items', null, false, controller.signal, { responseType });
    await new Promise((resolve) => setImmediate(resolve));

    controller.abort();
    finishBody(responseType === 'data' ? '{"id":"old-user-data"}' : new Blob(['old-user-data']));

    await assert.rejects(request, { name: 'AbortError' });
  }
});

test('blob mode preserves export bytes and decodes the response filename', async () => {
  const bytes = new Uint8Array([80, 75, 3, 4, 0, 255]);
  mock.method(globalThis, 'fetch', async () => new Response(bytes, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': "attachment; filename*=UTF-8''v%C3%BDsledky.xlsx",
    },
  }));
  const service = new UniversalService();

  const result = await service.get('/api/export', null, false, null, { responseType: 'blob' });

  assert.equal(result.filename, 'výsledky.xlsx');
  assert.deepEqual(new Uint8Array(await result.blob.arrayBuffer()), bytes);
});

test('blob mode leaves an absent filename to the caller', async () => {
  mock.method(globalThis, 'fetch', async () => new Response('file bytes'));
  const service = new UniversalService();

  const result = await service.get('/api/export', null, false, null, { responseType: 'blob' });

  assert.equal(result.filename, null);
  assert.equal(await result.blob.text(), 'file bytes');
});

test('blob mode parses JSON replies and rejects JSON failures instead of downloading them', async () => {
  const responses = [
    Response.json({ success: true, data: { id: 'export-job' } }),
    Response.json({ success: false, warning: true, message: 'Export unavailable' }),
    Response.json({ message: 'Forbidden' }, { status: 403 }),
  ];
  mock.method(globalThis, 'fetch', async () => responses.shift());
  const service = new UniversalService();

  assert.deepEqual(await service.get('/api/export', null, false, null, { responseType: 'blob' }), { id: 'export-job' });
  await assert.rejects(service.get('/api/export', null, false, null, { responseType: 'blob' }), (error) => {
    assert.equal(error.status, 200);
    assert.equal(error.warning, true);
    assert.equal(error.response.success, false);
    return true;
  });
  await assert.rejects(service.get('/api/export', null, false, null, { responseType: 'blob' }), (error) => error.status === 403);
});

test('legacy JSON mode still returns false-success envelopes and rejects empty JSON bodies', async () => {
  const failure = { success: false, warning: true, message: 'Partial operation' };
  const responses = [Response.json(failure), new Response(null, { status: 204 })];
  mock.method(globalThis, 'fetch', async () => responses.shift());
  const service = new UniversalService();

  assert.deepEqual(await service.post('/api/item', {}, null, false), failure);
  await assert.rejects(service.get('/api/item', null, false), SyntaxError);
});

test('data mode dispatches its parsed result once without unwrapping domain data again', async () => {
  const dto = { id: 'item', data: { field: 'domain value' } };
  const responses = [Response.json({ success: true, data: dto }), Response.json(dto), new Response(null, { status: 204 })];
  const actions = [];
  mock.method(globalThis, 'fetch', async () => responses.shift());
  const service = new UniversalService({ store: { dispatch: (action) => actions.push(action) } });
  const action = (data) => ({ type: 'items', data });

  for (const expected of [dto, dto, null]) {
    assert.deepEqual(await service.get('/api/items', action, true, null, { responseType: 'data' }), expected);
    assert.deepEqual(actions.at(-1), { type: 'items', data: expected });
  }
  assert.equal(actions.length, 3);
});

test('blob mode dispatches the same blob and filename returned to its caller', async () => {
  const actions = [];
  mock.method(globalThis, 'fetch', async () => new Response('file bytes', {
    headers: { 'Content-Disposition': 'attachment; filename="results.xlsx"' },
  }));
  const service = new UniversalService({ store: { dispatch: (action) => actions.push(action) } });
  const action = (data) => ({ type: 'file', data });

  const result = await service.get('/api/export', action, true, null, { responseType: 'blob' });

  assert.equal(result.filename, 'results.xlsx');
  assert.equal(await result.blob.text(), 'file bytes');
  assert.equal(actions.length, 1);
  assert.equal(actions[0].data, result);
});

test('blob mode preserves literal percent characters in ordinary filenames', async () => {
  mock.method(globalThis, 'fetch', async () => new Response('file bytes', {
    headers: { 'Content-Disposition': 'attachment; filename="Results 100% and %25.xlsx"' },
  }));
  const service = new UniversalService();

  const result = await service.get('/api/export', null, false, null, { responseType: 'blob' });

  assert.equal(result.filename, 'Results 100% and %25.xlsx');
  assert.equal(await result.blob.text(), 'file bytes');
});

test('blob mode prefers a valid RFC5987 filename over the ordinary fallback', async () => {
  mock.method(globalThis, 'fetch', async () => new Response('file bytes', {
    headers: { 'Content-Disposition': "attachment; filename=results.xlsx; filename*=UTF-8'sk'v%C3%BDsledky.xlsx" },
  }));
  const service = new UniversalService();

  const result = await service.get('/api/export', null, false, null, { responseType: 'blob' });

  assert.equal(result.filename, 'výsledky.xlsx');
  assert.equal(await result.blob.text(), 'file bytes');
});

test('blob mode retains successful bytes when an encoded filename is malformed', async () => {
  const dispositions = [
    "attachment; filename=results.xlsx; filename*=UTF-8''bad%name.xlsx",
    "attachment; filename*=UTF-8''bad%name.xlsx",
  ];
  mock.method(globalThis, 'fetch', async () => new Response('file bytes', {
    headers: { 'Content-Disposition': dispositions.shift() },
  }));
  const service = new UniversalService();

  for (const expected of ['results.xlsx', null]) {
    const result = await service.get('/api/export', null, false, null, { responseType: 'blob' });
    assert.equal(result.filename, expected);
    assert.equal(await result.blob.text(), 'file bytes');
  }
});


test('opt-in notifications preserve success envelope data and show the backend message once', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let payload;
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json(payload));

  for (const responseType of ['data', 'blob']) {
    for (const data of [{ id: 'created' }, undefined]) {
      payload = { success: true, warning: false, message: 'Dotazník bol vymazaný.', ...(data ? { data } : {}) };
      const result = await service.delete('/api/items', {}, null, false, null, { responseType, notify: true });

      assert.deepEqual(result, data ?? null);
      assert.deepEqual(notify.mock.calls.at(-1).arguments, [payload.message, true, true]);
    }
  }
  assert.equal(notify.mock.callCount(), 4);
  assert.equal(fetch.mock.calls[0].arguments[1].notify, undefined);
});

test('opt-in warning notifications take precedence for success and failure envelopes', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let payload;
  mock.method(globalThis, 'fetch', async () => Response.json(payload));

  for (const responseType of ['data', 'blob']) {
    for (const success of [true, false]) {
      payload = { success, warning: true, message: 'Niektoré položky sa nepodarilo presunúť.' };
      const request = service.patch('/api/items', {}, null, false, null, { responseType, notify: true });

      if (success) assert.equal(await request, null);
      else await assert.rejects(request, (error) => {
        assert.equal(error.notified, true);
        assert.equal(error.warning, true);
        assert.equal(error.message, payload.message);
        return true;
      });
      assert.deepEqual(notify.mock.calls.at(-1).arguments, [payload.message, true, 'WARNING']);
    }
  }
  assert.equal(notify.mock.callCount(), 4);
});

test('opt-in notifications mark HTTP 200 domain failures as notified while still rejecting them', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const payload = { success: false, warning: false, message: 'Dotazník sa nepodarilo vymazať.' };
  mock.method(globalThis, 'fetch', async () => Response.json(payload));
  const service = new UniversalService();

  for (const responseType of ['data', 'blob']) {
    await assert.rejects(service.delete('/api/items', {}, null, false, null, { responseType, notify: true }), (error) => {
      assert.equal(error.status, 200);
      assert.equal(error.notified, true);
      assert.deepEqual(error.response, payload);
      assert.equal(error.warning, false);
      return true;
    });
    assert.deepEqual(notify.mock.calls.at(-1).arguments, [payload.message, true, false]);
  }
  assert.equal(notify.mock.callCount(), 2);
});

test('opt-in HTTP error notifications use the backend message without requiring a success field', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let payload;
  mock.method(globalThis, 'fetch', async () => Response.json(payload, { status: 403 }));

  for (const responseType of ['data', 'blob']) {
    for (payload of [{ message: 'Prístup bol zamietnutý.' }, { success: true, message: 'Prístup bol zamietnutý.' }]) {
      await assert.rejects(service.post('/api/items', {}, null, false, null, { responseType, notify: true }), (error) => {
        assert.equal(error.status, 403);
        assert.equal(error.notified, true);
        assert.equal(error.message, payload.message);
        return true;
      });
      assert.deepEqual(notify.mock.calls.at(-1).arguments, [payload.message, true, false]);
    }
  }
  assert.equal(notify.mock.callCount(), 4);
});

test('notifications stay silent by default and when explicitly disabled', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let success;
  mock.method(globalThis, 'fetch', async () => Response.json({ success, message: 'Backend message' }));

  for (const responseType of ['data', 'blob']) {
    for (const options of [{ responseType }, { responseType, notify: false }]) {
      for (success of [true, false]) {
        const request = service.post('/api/items', {}, null, false, null, options);
        if (success) assert.equal(await request, null);
        else await assert.rejects(request, (error) => {
          assert.equal(error.notified, undefined);
          return true;
        });
      }
    }
  }
  assert.equal(notify.mock.callCount(), 0);
});

test('opt-in notifications ignore domain DTO messages and absent, blank or non-string messages', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let payload;
  mock.method(globalThis, 'fetch', async () => Response.json(payload));

  for (const responseType of ['data', 'blob']) {
    for (payload of [
      { id: 'item', message: 'A domain field' },
      { success: 'true', message: 'A domain field' },
      { success: true },
      { success: true, message: '' },
      { success: true, message: '   ' },
      { success: true, message: 12 },
      { success: false, message: '' },
      { success: false },
    ]) {
      const request = service.post('/api/items', {}, null, false, null, { responseType, notify: true });
      if (payload.success === false) await assert.rejects(request, (error) => {
        assert.equal(error.notified, undefined);
        return true;
      });
      else assert.deepEqual(await request, typeof payload.success === 'boolean' ? null : payload);
    }
  }
  assert.equal(notify.mock.callCount(), 0);
});

test('opt-in notifications leave empty responses and binary exports silent', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const responses = [new Response(null, { status: 204 }), new Response('file bytes')];
  mock.method(globalThis, 'fetch', async () => responses.shift());
  const service = new UniversalService();

  assert.equal(await service.delete('/api/items', {}, null, false, null, { responseType: 'data', notify: true }), null);
  const result = await service.get('/api/export', null, false, null, { responseType: 'blob', notify: true });
  assert.equal(await result.blob.text(), 'file bytes');
  assert.equal(notify.mock.callCount(), 0);
});

test('opt-in notifications do not display a response body that finishes after cancellation', async () => {
  const notify = mock.fn();
  globalThis.window = { notify };
  const service = new UniversalService();
  let response;
  mock.method(globalThis, 'fetch', async () => response);

  for (const responseType of ['data', 'blob']) {
    const controller = new AbortController();
    let finishBody;
    response = Response.json({});
    response.text = () => new Promise((resolve) => { finishBody = resolve; });
    const request = service.post('/api/items', {}, null, false, controller.signal, { responseType, notify: true });
    await new Promise((resolve) => setImmediate(resolve));

    controller.abort();
    finishBody(JSON.stringify({ success: true, message: 'Obsolete response' }));

    await assert.rejects(request, { name: 'AbortError' });
  }
  assert.equal(notify.mock.callCount(), 0);
});

test('opt-in notifications are safe without the shell window or its notify function', async () => {
  const service = new UniversalService();
  let success;
  mock.method(globalThis, 'fetch', async () => Response.json({ success, message: 'Backend message' }));

  for (const host of [undefined, {}, { notify: null }]) {
    if (host) globalThis.window = host;
    else delete globalThis.window;
    for (const responseType of ['data', 'blob']) {
      for (success of [true, false]) {
        const request = service.post('/api/items', {}, null, false, null, { responseType, notify: true });
        if (success) assert.equal(await request, null);
        else await assert.rejects(request, (error) => {
          assert.equal(error.message, 'Backend message');
          assert.equal(error.notified, undefined);
          return true;
        });
      }
    }
  }
});

test('rejects non-HTTP endpoints for all request paths without invoking fetch', async () => {
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json({}));
  const service = new UniversalService();
  const url = 'file:///records';
  await assert.rejects(service.get(url, null, false), /Invalid API URL/);
  await assert.rejects(service.post(url, { title: 'Review' }, null, false), /Invalid API URL/);
  await assert.rejects(service.loadPromise(url), /Invalid API URL/);
  await assert.rejects(service.loadOnePromise(url), /Invalid API URL/);
  assert.equal(fetch.mock.callCount(), 0);
});

test('legacy store dispatch does not write a response envelope to the console', async () => {
  const log = mock.method(console, 'error', () => {});
  mock.method(globalThis, 'fetch', async () => Response.json({ success: false, message: 'Example data' }));
  const service = new UniversalService();
  await service.get('/items', null, true, null, { responseType: 'data' });
  assert.deepEqual(log.mock.calls[0].arguments, ['Request or store update failed.']);
});
