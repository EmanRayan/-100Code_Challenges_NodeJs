import fs from 'fs/promises';


async function ensureFile(name, content) {
  try {
    await fs.access(name);
  } catch {
    await fs.writeFile(name, content);
    console.log(`${name} created for testing`);
  }
}

async function run() {
  // إنشاء الملفات تلقائيًا
  await ensureFile('a.txt', 'Hello from a.txt');
  await ensureFile('missing.txt', 'Hello from missing.txt'); // الآن الملف موجود لتجنب ENOENT

  const p1 = fs.readFile('a.txt');       
  const p2 = fs.readFile('missing.txt'); 

 
  Promise.race([p1, p2])
    .then(data => console.log('Race result length:', data.length))
    .catch(err => console.log('Race error:', err.message));

   
  Promise.allSettled([p1, p2]).then(results => {
    console.log('AllSettled results:', results);
  });
}

run();
