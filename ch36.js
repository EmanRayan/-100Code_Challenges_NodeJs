import http from 'http';



const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/sum') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { a, b } = JSON.parse(body);
        if (typeof a !== 'number' || typeof b !== 'number') {
          throw new Error('Invalid input: a and b must be numbers');
        }
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ sum: a + b }));
      } catch (err) {
        res.writeHead(400, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  } else {
    res.writeHead(404, {'Content-Type': 'text/plain'});
    res.end('Not Found');
  }
});

const PORT = 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
