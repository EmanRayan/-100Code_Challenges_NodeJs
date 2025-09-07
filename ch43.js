import express from 'express';
const app = express();
app.use(express.json());
const PORT = 3008;

app.post('/users', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });
  res.json({ message: `User created with email: ${email}` });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
