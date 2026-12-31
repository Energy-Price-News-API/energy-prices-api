import { jest } from '@jest/globals';
//import supertest from 'supertest';
import regions from '../../../src/data/regions.json' with { type: 'json' };
import sources from '../../../src/data/sources.json' with { type: 'json' };

// The server fetches articles as soon as it is imported, so axios has to be mocked first
jest.unstable_mockModule('axios', () => import('../../../__mocks__/mockAxios.js'));

const { default: mockAxios } = await import('axios');
const { default: createServer } = await import('../../../src/server.js');

const app = createServer();
//const request = supertest(app);

describe.skip('News All Articles (Main) Route', () => {
  
describe.skip('News Api Route', () => {
  beforeEach(() => mockAxios.get('_'));

  it('should return all the articles', async () => {
    const response = await request.get('/api/news');
    expect(mockAxios.get).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
  });
});

describe.skip('News Sources Api Route', () => {
  beforeEach(() => mockAxios.get('_'));

  it('should return a list of all available sources', async () => {
    const response = await request.get('/api/news/sources');
    expect(mockAxios.get).toHaveBeenCalledTimes(sources.length + 1); // call until it has no more to call
    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
  })
})

describe.skip('/api/news/sources', () => {
  beforeEach(() => mockAxios.get('_')  );

  it('should return data by regions', async () => {
    
    const response = await request.get('/api/news/regions');
    const SUPPORTED_REGIONS = JSON.parse(JSON.stringify(regions)).map(region => region.name);
    const responseRegions = Object.entries(response.body).map(([_, value]) => value.name);

    expect(mockAxios.get).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
    expect(SUPPORTED_REGIONS).toEqual(responseRegions);
  });

  it('should return data by region id', async () => {
    const REGION = 'asia';
    const response = await request.get(`/api/news/regions/${REGION}`);
    const responseByRegions = Object.entries(response.body).map(([_, value]) => value.Region);

    expect(mockAxios.get).toHaveBeenCalledTimes(responseByRegions.length + 1);
    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
    responseByRegions.forEach(region => expect(region.toLowerCase()).toBe(REGION));
  });

  it('should return 404 for unsupported region id', async () => {
    const REGION = 'unsupportedRegion';
    const response = await request.get(`/api/news/regions/${REGION}`);

    expect(mockAxios.get).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(404);
    expect(response.body).toBeTruthy();
    expect(response.data).toBe(undefined);
  });
})
});

describe.skip('/api/news/sources/:sourceId', () => {
  beforeEach(() => mockAxios.get('_')  );

  it('should return a list of sources having same sourceId(i.e name)', async () => {
    
    const response = await request.get('/api/news/sources/thetimes');
    const responseSource = Object.keys(response.body).map((key) => response.body[key].source).some(value => value === "The Times");

    expect(mockAxios.get).toHaveBeenCalledTimes(2);
    expect(response.status).toBe(200);
    expect(response.body).toBeTruthy();
    expect(responseSource).toBeTruthy();
  });
})

