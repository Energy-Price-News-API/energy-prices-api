import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import getTitle from '../../src/utils/getTitle.js';

describe('Get Title Method', () => {
  let title = '';

  it('should return the title if there is no alt tag', () => {
    title = 'Article title';
    const value = getTitle(title);
    assert.equal(value, title);
  });

  it('should filter the title and return everything inside the alt tag', () => {
    title = `<img src="//thetimes.co.uk/abracadabra" alt="Article title">`;
    const value = getTitle(title);
    assert.equal(value, 'Article title');
  });

  it('should split the title by "..." and return the first one in the array', () => {
    title = `Inflation hit a 40-year high ... City economists had forecast a rise of 9.1 per cent.`;
    const value = getTitle(title);
    assert.equal(value, 'Inflation hit a 40-year high ');
  });
});
