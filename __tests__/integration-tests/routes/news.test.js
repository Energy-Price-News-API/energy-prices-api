import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, it, mock } from 'node:test';
import axios from 'axios';
import sourcePage from '../../../__mocks__/sourcePage.js';
import regions from '../../../src/data/regions.json' with { type: 'json' };
import sources from '../../../src/data/sources.js';

const get = mock.method(axios, 'get', async () => ({ data: sourcePage }));

// The server fetches articles as soon as it is imported, so axios has to be mocked first
const { default: createServer } = await import('../../../src/server.js');

describe('News Api Routes', () => {
  let server;
  let baseUrl;

  const request = (path) => fetch(baseUrl + path);

  before(async () => {
    server = createServer().listen(0, '127.0.0.1');
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  beforeEach(() => get.mock.resetCalls());

  after(() => server.close());

  it('should return all the articles', async () => {
    const response = await request('/api/news');
    const [article] = Object.values(await response.json());

    assert.equal(response.status, 200);
    assert.match(article.title, /^Pension fund opposes AGL Energy split/);
    assert.equal(
      article.image,
      'https://www.telegraph.co.uk/bills-and-utilities/renewable-energy/'
    );
  });

  it('should return a list of all available sources', async () => {
    const response = await request('/api/news/sources');
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(Object.keys(body).length, sources.length);
    assert.equal(get.mock.callCount(), sources.length);
  });

  it('should only return articles from the requested source', async () => {
    const response = await request('/api/news/sources/thetimes');
    const articles = Object.values(await response.json());

    assert.equal(response.status, 200);
    assert.ok(articles.length > 0);
    assert.ok(articles.every(({ source }) => source === 'The Times'));
    assert.equal(get.mock.callCount(), 1);
  });

  it('should return 404 for an unsupported source id', async () => {
    const response = await request('/api/news/sources/unsupportedSource');

    assert.equal(response.status, 404);
  });

  it('should return all the regions', async () => {
    const response = await request('/api/news/regions');
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(
      Object.values(body).map(({ name }) => name),
      regions.map(({ name }) => name)
    );
  });

  it('should list a region for every source', () => {
    const names = regions.map(({ name }) => name);

    for (const source of sources) {
      assert.ok(names.includes(source.region), `${source.name}: ${source.region}`);
    }
  });

  it('should only return sources from the requested region', async () => {
    const response = await request('/api/news/regions/asia');
    const body = Object.values(await response.json());

    assert.equal(response.status, 200);
    assert.ok(body.length > 0);
    assert.ok(body.every(({ Region }) => Region === 'Asia'));
  });

  it('should return 404 for an unsupported region id', async () => {
    const response = await request('/api/news/regions/unsupportedRegion');

    assert.equal(response.status, 404);
  });
});
