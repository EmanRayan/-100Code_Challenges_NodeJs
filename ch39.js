import express from 'express';
const app = express();

app.get('/', (req, res) => res.send('OK'));

app.listen(3006, () => console.log('Express app running on port 3006'));
