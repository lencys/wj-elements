import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';

import { upload } from '../../packages/wje-file-upload/service/service.js';

for (const [description, bytes, size] of [
  ['a file smaller than a chunk', Buffer.from([255]), 4],
  ['a five-byte text file', Buffer.from('Ahoj!'), 2],
  ['binary data with an exact final chunk', Buffer.from([0, 255, 13, 10, 128, 0, 42, 254]), 4],
  ['UTF-8 characters split across chunks with a partial final chunk', Buffer.from('Až🙂B!'), 2],
  ['a multi-megabyte file with the default chunk size', Buffer.alloc(2 * 1024 * 1024 + 17, '0123456789abc'), undefined],
]) {
  test(`multipart upload preserves ${description}`, async (t) => {
    const parts = [];
    const server = createServer(async (req, res) => {
      try {
        const request = new Request(`http://127.0.0.1${req.url}`, {
          method: req.method, headers: req.headers, body: req, duplex: 'half',
        });
        const form = await request.formData();
        parts.push({
          index: form.get('chunkIndex'),
          total: form.get('totalChunks'),
          name: form.get('fileName'),
          bytes: Buffer.from(await form.get('file').arrayBuffer()),
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ received: parts.length }));
      } catch {
        res.writeHead(400).end();
      }
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));

    const file = new File([bytes], 'príloha.bin', { type: 'application/octet-stream' });
    const send = upload(`http://127.0.0.1:${server.address().port}/upload`, size?.toString());
    const result = await send(file, { setAttribute() {} });
    const chunkSize = size ?? 1024 * 1024;
    const count = Math.ceil(bytes.length / chunkSize);

    assert.equal(result.file, file);
    assert.deepEqual(result.data, { received: count });
    assert.equal(parts.length, count);
    parts.forEach((part, index) => {
      assert.equal(part.name, file.name);
      assert.equal(part.index, String(index));
      assert.equal(part.total, String(count));
      const expected = bytes.subarray(index * chunkSize, (index + 1) * chunkSize);
      assert.equal(part.bytes.length, expected.length);
      assert.ok(part.bytes.equals(expected), `Unexpected bytes in chunk ${index}`);
    });
    assert.ok(Buffer.concat(parts.map(part => part.bytes)).equals(bytes), 'Reassembled file differs from original');
  });
}
