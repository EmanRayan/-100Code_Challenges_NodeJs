import http from 'http';

// مصفوفة لتخزين Middlewares
const middlewares = [];

// دالة لإضافة Middleware
function use(fn) {
  middlewares.push(fn);
}

// دالة لتشغيل Middlewares بالترتيب
function runMiddlewares(req, res) {
  let index = 0;

  function next() {
    const middleware = middlewares[index++];
    if (middleware) {
      middleware(req, res, next);
    }
  }

  next();
}

// تسجيل بعض Middlewares كمثال
use((req, res, next) => {
  console.log(`Request URL: ${req.url}`);
  next();
});

use((req, res, next) => {
  res.setHeader('X-Custom-Header', 'Middleware-Test');
  next();
});

use((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello from middleware runner!');
});

// إنشاء السيرفر
const PORT = 3005;
const server = http.createServer((req, res) => runMiddlewares(req, res));

// تشغيل السيرفر
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
