import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const folderPath = path.join(__dirname, 'new_folder');

try {
  fs.rmdirSync(folderPath);
  console.log('Folder deleted successfully at', folderPath);
} catch (err) {
  console.error('Error:', err.message);
}

