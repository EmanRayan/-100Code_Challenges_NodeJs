import http from 'http';
import { URL } from 'url';

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === 'GET' && url.pathname === '/greet') {
    const name = url.searchParams.get('name') || 'Guest';
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(`Hello, ${name}.`);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(3004, () => console.log('Server running on port 3004'));
