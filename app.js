const { createServer } = require('http');
const next = require('next');
const path = require('path');

const port = Number(process.env.PORT) || 3000;

const app = next({
  dev: false,
  dir: path.join(__dirname),
});

const handle = app.getRequestHandler();

app.prepare()
  .then(() => {
    const server = createServer((req, res) => {
      handle(req, res);
    });

    server.listen(port, () => {
      console.log(`Shery Travels Next.js running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Next.js startup failed:', error);
    process.exit(1);
  });