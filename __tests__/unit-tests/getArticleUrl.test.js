import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import getArticleUrl from '../../src/utils/getArticleUrl.js';

describe('Get Article Url Method', () => {
  const proxied = 'https://12ft.io/https://site.test';

  it('should add the base to a relative link', () => {
    assert.equal(getArticleUrl('https://site.test', '/a'), 'https://site.test/a');
    assert.equal(getArticleUrl(proxied, '/a'), 'https://12ft.io/https://site.test/a');
  });

  it('should leave an absolute link as it is', () => {
    assert.equal(
      getArticleUrl('https://site.test/', 'https://site.test/a'),
      'https://site.test/a'
    );
  });

  it('should not repeat the site for an absolute link behind the proxy', () => {
    assert.equal(
      getArticleUrl(proxied, 'https://site.test/a'),
      'https://12ft.io/https://site.test/a'
    );
  });
});
