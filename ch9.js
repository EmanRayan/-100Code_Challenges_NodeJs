import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// مسار السكريبت الحالي
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// مسار الملف الذي تريد الإضافة له
const filePath = path.join(__dirname, 'output.txt');

// إضافة نص جديد لنهاية الملف
fs.appendFileSync(filePath, '\nAppended text.');
console.log('Text appended successfully at', filePath);
