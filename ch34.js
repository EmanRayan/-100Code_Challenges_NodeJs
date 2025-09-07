async function safe(asyncFn) {
  try {
    const data = await asyncFn();
    return [null, data];
  } catch (err) {
    return [err, null];
  }
}

// مثال للاستخدام
import fs from 'fs/promises';

async function test() {
  const [err, data] = await safe(() => fs.readFile('a.txt'));
  if (err) console.log('Error:', err.message);
  else console.log('Data length:', data.length);
}

test();
