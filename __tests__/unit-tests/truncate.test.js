import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import truncate from '../../src/utils/truncate.js';
import articles from '../../__mocks__/articles.js';

describe('Truncate String Method', () => {
      let mockReq = {
        query: {
            trunc: 5
        }
      };

      let mockReqLong = {
        query: {
            trunc: 30
        }
      }

      let mockRes = {};

    it('should not truncate a string less than 10 characters in length', () => {
        const value = truncate(mockReq, mockRes, articles);
        assert.equal(value.tinyTitle.title, articles.tinyTitle.title);
        assert.equal(value.tinyTitle.title.length, articles.tinyTitle.title.length);
    });

    it('should truncate to a minimum of 10 characters', () => {
        const value = truncate(mockReq, mockRes, articles);
        assert.equal(value.shortTitle.title, 'energy sec...');
        assert.equal(value.mediumTitle.title.length, 13);
        assert.equal(value.longTitle.title.length, 13);
        assert.equal(value.tinyTitle.title.length, 8);
    });

    it('should end truncated titles with an ellipsis', () => {
        const value = truncate(mockReq, mockRes, articles);
        assert.equal(value.shortTitle.title.slice(-3), '...');
        assert.equal(value.mediumTitle.title.slice(-3), '...');
        assert.equal(value.longTitle.title.slice(-3), '...');
        assert.equal(value.tinyTitle.title.slice(-3), 'ill');
    });

    it('should truncate according to query param set', () => {
        const value = truncate(mockReqLong, mockRes, articles);
        assert.equal(value.shortTitle.title, articles.shortTitle.title);
        assert.equal(value.mediumTitle.title, 'India is moving quite quickly ...');
        assert.equal(value.longTitle.title, 'PM Modi pointed out that India...');
        assert.equal(value.tinyTitle.title, articles.tinyTitle.title);
    });

    it('should return the same articles as it is sent', () => {
        const value = truncate(mockReqLong, mockRes, articles);
        assert.deepEqual(Object.keys(value), Object.keys(articles));

        for (const article of Object.values(value)) {
            for (const key of ['title', 'url', 'source', 'image']) {
                assert.equal(typeof article[key], 'string');
            }
        }
    });
});
