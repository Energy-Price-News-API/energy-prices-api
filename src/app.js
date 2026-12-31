const PORT = 8000;
import createServer from './server.js';

const app = createServer();

if (process.env.NODE_ENV !== 'test') {
  app.listen(process.env.PORT || PORT, () =>
    console.log(`server running on PORT ${PORT}`)
  );
}
