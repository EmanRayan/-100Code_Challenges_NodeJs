import express from 'express';
import path from 'path';
const app = express();
const PORT = 3010;

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
