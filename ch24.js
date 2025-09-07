import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'large.bin');

if (!fs.existsSync(filePath)) {
  const buffer = Buffer.alloc(10 * 1024 * 1024, 0); 
  fs.writeFileSync(filePath, buffer);
  console.log('large.bin created for testing');
}

console.time('readLargeFile');
fs.readFile(filePath, (err, data) => {
  if (err) throw err;
  console.timeEnd('readLargeFile');
});
