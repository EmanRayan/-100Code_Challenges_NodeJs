async function retry(fn, times) {
  let lastError;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

// مثال استخدام
let count = 0;
async function failSometimes() {
  count++;
  if (count < 3) throw new Error('Failed!');
  return 'Success!';
}

retry(failSometimes, 5)
  .then(console.log)  // Success!
  .catch(err => console.error(err.message));
