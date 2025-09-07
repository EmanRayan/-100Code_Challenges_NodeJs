import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'output.txt');

fs.writeFileSync(filePath, 'This is a new file.');
console.log('File created at:', filePath);
