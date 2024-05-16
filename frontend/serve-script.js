import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const serve = require('serve');

const server = serve('build', { // 'build' is the directory to serve
  port: 3000,
});

console.log(`Serving on http://localhost:3000`);
