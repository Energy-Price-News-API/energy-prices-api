import path from 'path';
import express from 'express';
import main from './routes/main.js';
import apiNews from './routes/api/news.js';
// import apiTwitter from './routes/api/twitter.js';
import { rateLimit } from 'express-rate-limit';

function createServer() {
  const app = express();

  // set up rate limiter: maximum of 60 requests per minute
  const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 60, // 1 request per second
  });

  // apply rate limiter to all requests
  app.use(limiter);
  app.use(express.static('public'));
  app.use('/', main);
  app.use('/api/news', apiNews);
//  app.use('/api/twitter', apiTwitter);
  app.use((req, res, next) => {
    res.status(404).sendFile(path.resolve('./src/views/not-found.html'));
  });

  return app;
}

export default createServer;
