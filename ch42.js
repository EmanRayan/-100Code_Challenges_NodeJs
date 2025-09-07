import express from 'express';
const app = express();
const PORT = 3007;
 
app.get('/', (req, res) => {
  throw new Error('Something went wrong!');
}); 
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
