import fs from 'fs/promises';

async function ensureFile(name, content) {
  try {
    await fs.access(name);
  } catch {
    await fs.writeFile(name, content);
    console.log(`${name} created for testing`);
  }
}

async function readFiles() {
  await ensureFile('a.txt', 'Hello from a.txt');
  await ensureFile('b.txt', 'Hello from b.txt');

  const [dataA, dataB] = await Promise.all([
    fs.readFile('a.txt'),
    fs.readFile('b.txt')
  ]);

  console.log('Total bytes:', dataA.length + dataB.length);
}

readFiles();
