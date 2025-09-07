import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const folderPath = path.join(__dirname, 'new_folder');

fs.mkdirSync(folderPath, { recursive: true });
console.log('Folder created successfully at', folderPath);
