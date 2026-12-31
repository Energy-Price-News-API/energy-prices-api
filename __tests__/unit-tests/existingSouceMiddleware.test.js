import assert from 'node:assert/strict';
import path from 'node:path';
import { describe, it, mock } from 'node:test';
import existingSourceMiddleware from '../../src/middlewares/existingSourceMiddleware.js';

const validIds = [
  'theGuardian',
  'theTimes',
  'theTelegraph',
  'metroUK',
  'newsBytes',
  'bbcNews',
  'skyNews',
  'reuters',
  'cnn',
  'cnbc',
  'abcNews',
  'theNewYorkTimes',
  'abpNews',
  'zeeNews',
  'theEconomicTimes',
  'theGlobeAndMail',
  'euroNews',
];

// Express route params are always strings
const invalidIds = ['', 'notASource', 'the guardian'];

function callMiddleware(sourceId) {
  const res = { status: mock.fn(() => res), sendFile: mock.fn() };
  const next = mock.fn();
  existingSourceMiddleware({ params: { sourceId } }, res, next);

  return { res, next };
}

describe('existingSourceMiddleware', () => {
  for (const id of validIds) {
    it(`should pass control to the next middleware for "${id}"`, () => {
      const { next } = callMiddleware(id);
      assert.equal(next.mock.callCount(), 1);
    });
  }

  for (const id of invalidIds) {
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
