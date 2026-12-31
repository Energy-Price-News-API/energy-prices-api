const getDataFromHtml = require('../../src/utils/getDataFromHtml');

const page = (body) => `<!DOCTYPE html>
<html>
  <head><meta property="og:image" content="https://site.test/a.png?x=1&amp;y=2"></head>
  <body>${body}</body>
</html>`;

describe('Get Data From Html Method', () => {
  it('should throw when there is no html', () => {
    expect(() => getDataFromHtml('')).toThrow('There is nothing to load here');
  });

  it('should return the title, url and site image of a matching link', () => {
    const html = page('<a href="/a?b=1&amp;c=2">Petrol prices &amp; you</a>');

    expect(getDataFromHtml(html)).toEqual([
      {
        title: 'Petrol prices & you',
        url: '/a?b=1&c=2',
        image: 'https://site.test/a.png?x=1&y=2',
      },
    ]);
  });

  it('should match text in nested tags and strip line breaks', () => {
    const html = page('<a href="/a"><h3>\n<b>Petrol</b> prices\n</h3></a>');

    expect(getDataFromHtml(html)[0].title).toBe('Petrol prices');
  });

  it('should ignore links without a keyword', () => {
    expect(getDataFromHtml(page('<a href="/a">Football</a>'))).toEqual([]);
  });

  it('should leave the image undefined when the site has none', () => {
    const [article] = getDataFromHtml('<a href="/a">petrol prices</a>');

    expect(article.image).toBeUndefined();
  });
});
