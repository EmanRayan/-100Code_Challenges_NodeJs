import express from 'express';
import path from 'path';
const app = express();
const PORT = 3009;

app.use('/static', express.static(path.join(process.cwd(), 'public')));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
