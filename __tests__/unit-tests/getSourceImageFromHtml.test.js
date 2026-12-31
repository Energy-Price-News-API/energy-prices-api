import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import getSourceImageFromHtml from '../../src/utils/getSourceImageFromHtml.js';

describe('Get Source Image From Html Method', () => {
  it('should throw when there is no html', () => {
    assert.throws(() => getSourceImageFromHtml(''), { message: 'There is nothing to load here' });
  });

  it('should return the og:image of the page', () => {
    const html =
      '<head><meta charset="utf-8"><meta property="og:title" content="no"><meta property="og:image" content="yes.png"></head>';

    assert.equal(getSourceImageFromHtml(html), 'yes.png');
  });

  it('should return undefined when there is no og:image', () => {
    assert.equal(getSourceImageFromHtml('<head></head>'), undefined);
  });
});
