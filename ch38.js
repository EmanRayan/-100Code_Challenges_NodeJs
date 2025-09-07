const middlewares = [
  (req, res, next) => { console.log('Middleware 1'); next(); },
  (req, res, next) => { console.log('Middleware 2'); next(); },
  (req, res) => { console.log('Final handler'); res.end('Done'); }
];

const http = require('http');

const server = http.createServer((req, res) => {
  let i = 0;
  const next = () => {
    const fn = middlewares[i++];
    if (fn) fn(req, res, next);
  };
  next();
});

server.listen(3005, () => console.log('Server running on 3005'));
