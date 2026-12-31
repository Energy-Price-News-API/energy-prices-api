const getSourceImageFromHtml = require('../../src/utils/getSourceImageFromHtml');

describe('Get Source Image From Html Method', () => {
  it('should throw when there is no html', () => {
    expect(() => getSourceImageFromHtml('')).toThrow(
      'There is nothing to load here'
    );
  });

  it('should return the og:image of the page', () => {
    const html =
      '<head><meta charset="utf-8"><meta property="og:title" content="no"><meta property="og:image" content="yes.png"></head>';

    expect(getSourceImageFromHtml(html)).toBe('yes.png');
  });

  it('should return undefined when there is no og:image', () => {
    expect(getSourceImageFromHtml('<head></head>')).toBeUndefined();
  });
});
