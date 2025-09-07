import fs from 'fs/promises';

async function readFileAsync() {
  try {
    const data = await fs.readFile('a.txt');
    console.log(data.length);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

readFileAsync();
