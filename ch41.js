import express from 'express';

const app = express();
const PORT = 3006;
 
app.use((req, res, next) => {
  const start = Date.now();  
  res.on('finish', () => {
    const duration = Date.now() - start; 
    console.log(`${req.method} ${req.url} - ${duration}ms`);
  });
  next();
});
app.get('/', (req, res) => {
  res.send('Hello, middleware logger!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
