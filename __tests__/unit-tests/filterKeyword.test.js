import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import filterKeyword from '../../src/utils/filterKeyword.js';

describe('Filter keyword function', () => {
  let keyword = '';

  it('should replace the space with %20 in the keyword', () => {
    keyword = 'energy price';
    const value = filterKeyword(keyword);
    assert.equal(value, 'energy%20price');
  });

  it('should replace all the spaces with %20 in the keyword', () => {
    keyword = `electricity bill company firms`;
    const value = filterKeyword(keyword);
    assert.equal(value, 'electricity%20bill%20company%20firms');
  });
});
