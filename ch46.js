import express from 'express';
const app = express();
app.use(express.json());
const PORT = 3011;

let todos = [];
let idCounter = 1;

app.post('/todos', (req, res) => {
  const todo = { id: idCounter++, ...req.body };
  todos.push(todo);
  res.json(todo);
});

app.get('/todos', (req, res) => res.json(todos));
app.get('/todos/:id', (req, res) => {
  const t = todos.find(t => t.id === +req.params.id);
  res.json(t || { message: 'Not found' });
});

app.put('/todos/:id', (req, res) => {
  const idx = todos.findIndex(t => t.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  todos[idx] = { ...todos[idx], ...req.body };
  res.json(todos[idx]);
});

app.delete('/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== +req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
