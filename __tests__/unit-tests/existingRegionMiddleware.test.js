import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it, mock } from 'node:test';
import existingRegionMiddleware from '../../src/middlewares/existingRegionMiddleware.js';
import falsyValues from '../../__mocks__/falsyValues.js';

const validIds = [
  'asia',
  'americas',
  'europe',
];

function callMiddleware(regionId) {
  const res = { status: mock.fn(() => res), sendFile: mock.fn() };
  const next = mock.fn();
  existingRegionMiddleware({ params: { regionId } }, res, next);

  return { res, next };
}

describe('existingRegionMiddleware', () => {
  for (const id of validIds) {
    it(`should pass control to the next middleware for "${id}"`, () => {
      const { next } = callMiddleware(id);
      assert.equal(next.mock.callCount(), 1);
    });
  }

  for (const id of falsyValues) {
    it(`should send the "not-found.html" file for ${JSON.stringify(id)}`, () => {
      const { res, next } = callMiddleware(id);
      assert.equal(next.mock.callCount(), 0);
      assert.deepEqual(res.status.mock.calls[0].arguments, [404]);
      assert.deepEqual(res.sendFile.mock.calls[0].arguments, [
        path.resolve('./src/views/not-found.html'),
      ]);
    });
  }
});
