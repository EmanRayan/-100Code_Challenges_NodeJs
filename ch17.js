import http from 'http';

const server = http.createServer((req, res) => {
  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.end(`Received data: ${body}`);
    });
  } else {
    res.end('Send a POST request');
  }
});

server.listen(3002, () => console.log('Server listening on 3002'));
