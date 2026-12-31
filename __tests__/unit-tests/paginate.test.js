import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import paginate from '../../src/utils/paginate.js';
import mockarticles from '../../__mocks__/mockarticles.js';

describe('paginate the articles given to it ', () => {
    let mockReq = {
        query: {
            page: '1',
            limit:'5'
        },
        protocol:"http",
        hostname:"localhost",
        baseUrl:'http://localhost/example',
        path:'/articles',
        get()
        {
            return this.hostname;
        }

      };
    let mockRes = {

    }
    it('no pagination if page query is empty   ', () => {
        const value = paginate({...mockReq,query:{
            page:''
        }}, mockRes, mockarticles);
        assert.equal(Object.keys(value.results).length, 0);
            
    });

    it('no pagination if page query is 0   ', () => {
        const value = paginate({...mockReq,query:{
            page:0,
        }}, mockRes, mockarticles);
        assert.equal(Object.keys(value.results).length, 0);
        
        
    });
    it('should return an object with the required atributes ', () => {
        const value = paginate({...mockReq, query: {
            page: '2',
            limit:'5'
        }}, mockRes, mockarticles);
        assert.notEqual(value.next, undefined);
        assert.notEqual(value.previous, undefined);
        assert.notEqual(value.total, undefined);
        assert.notEqual(value.pages, undefined);
        assert.notEqual(value.limit, undefined);
        assert.notEqual(value.currentPage, undefined);
        assert.notEqual(value.results, undefined);
        


    });
    it('should return an object with the given limit of results ', () => {
        const value = paginate(mockReq, mockRes, mockarticles);
        const ariclesLength = Object.keys(mockarticles).length;
        if ( ariclesLength< mockReq.query.limit)
        {
        assert.equal(Object.keys(value.results).length, ariclesLength);
        }
        else  assert.equal(Object.keys(value.results).length, parseInt(mockReq.query.limit));
        
    });
    it('first page should have no next and no previous if total is less than or equal to limit ', () => {
        const value = paginate(mockReq, mockRes,Object.fromEntries(Object.entries(mockarticles).slice(0, mockReq.query.limit)));
        assert.equal(value.next, undefined);
        assert.equal(value.previous, undefined);
        
    });
    it('first page should have next and no previous if total is greater than  limit ', () => {
        const value = paginate(mockReq, mockRes, mockarticles);
        assert.notEqual(value.next, undefined);
        assert.equal(value.previous, undefined);
        
    });
    it('last page should have no next  ', () => {
        const value = paginate({...mockReq,query:{limit:5,page:Math.ceil(Object.keys(mockarticles).length/5)}}, mockRes, mockarticles);
        assert.notEqual(value.previous, undefined);
        assert.equal(value.next, undefined);
        
    });
    it('for negative limit and page absolute values should be taken  ', () => {
        const value = paginate({...mockReq,query:{page:-2,limit:-5}}, mockRes, mockarticles);
        assert.equal(value.currentPage, 2);
        assert.equal(value.limit, 5);
        
    });
    

})
