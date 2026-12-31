import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import getShortId from '../../src/utils/getShortId.js';
import sources from '../../src/data/sources.json' with { type: 'json' };

describe('Get Short Id Method', () => {
  const url = 'https://www.theguardian.com/environment/energy';

  it('should return the same id for the same url', () => {
    assert.equal(getShortId(url), getShortId(url));
  });

  it('should return a different id for a different url', () => {
    assert.notEqual(getShortId(url), getShortId(url + '/prices'));
  });

  it('should return an id of 10 characters', () => {
    assert.equal(getShortId(url).length, 10);
  });

  it('should only return url safe characters', () => {
    assert.match(getShortId(url), /^[A-Za-z0-9_-]{10}$/);
  });

  it('should return unique ids for every source', () => {
    const ids = sources.map((source) => getShortId(source.site));

    assert.equal(new Set(ids).size, sources.length);
  });
});
