import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import getDataFromHtml from '../../src/utils/getDataFromHtml.js';

const page = (body) => `<!DOCTYPE html>
<html>
  <head><meta property="og:image" content="https://site.test/a.png?x=1&amp;y=2"></head>
  <body>${body}</body>
</html>`;

describe('Get Data From Html Method', () => {
  it('should throw when there is no html', () => {
    assert.throws(() => getDataFromHtml(''), { message: 'There is nothing to load here' });
  });

  it('should return the title, url and site image of a matching link', () => {
    const html = page('<a href="/a?b=1&amp;c=2">Petrol prices &amp; you</a>');

    assert.deepEqual(getDataFromHtml(html), [
      {
        title: 'Petrol prices & you',
        url: '/a?b=1&c=2',
        image: 'https://site.test/a.png?x=1&y=2',
      },
    ]);
  });

  it('should match text in nested tags and strip line breaks', () => {
    const html = page('<a href="/a"><h3>\n<b>Petrol</b> prices\n</h3></a>');

    assert.equal(getDataFromHtml(html)[0].title, 'Petrol prices');
  });

  it('should ignore links without a keyword', () => {
    assert.deepEqual(getDataFromHtml(page('<a href="/a">Football</a>')), []);
  });

  it('should leave the image undefined when the site has none', () => {
    const [article] = getDataFromHtml('<a href="/a">petrol prices</a>');

    assert.equal(article.image, undefined);
  });
});
