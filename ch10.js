import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'output.txt');

try {
  fs.unlinkSync(filePath);
  console.log('File deleted successfully at', filePath);
} catch (err) {
  console.error('Error:', err.message);
}
