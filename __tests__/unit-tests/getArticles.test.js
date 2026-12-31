import assert from 'node:assert/strict';
import { describe, it, mock } from 'node:test';
import { setImmediate } from 'node:timers/promises';
import axios from 'axios';
import { getArticles } from '../../src/utils/getArticles.js';

const guardian = 'https://www.theguardian.com';

describe('Get Articles Method', () => {
  it('should survive failed image lookups and links without a href', async () => {
    const get = mock.method(axios, 'get', async (url) => {
      if (url !== `${guardian}/uk/money`) throw new Error('Forbidden');

      return { data: '<a>petrol prices</a><a href="/money/a">petrol prices</a>' };
    });
    mock.method(console, 'log', () => {});

    const articles = await getArticles();
    await setImmediate(); // articles are filled in after getArticles returns

    const [article, ...others] = Object.values(articles);

    assert.equal(others.length, 0);
    assert.equal(article.url, `https://12ft.io/${guardian}/money/a`);
    assert.match(article.image, /energy-prices-api-socials\.png$/);
    assert.ok(
      get.mock.calls.some(({ arguments: [url] }) => url === `${guardian}/money/a`)
    );
  });
});
