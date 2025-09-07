import http from 'http';

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({name: 'Eman', age: 22}));
});

server.listen(3001, () => {
  console.log('Server running on port 3001');
});
