// ch7.js
import fs from 'fs';

try {
  const data = fs.readFileSync('data.txt', 'utf8');
  console.log(data);
} catch (err) {
  console.error('Error:', err.message);
}
