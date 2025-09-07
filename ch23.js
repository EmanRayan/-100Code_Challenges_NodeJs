import os from 'os';

console.log('Platform:', os.platform());
console.log('CPU cores:', os.cpus().length);
console.log('Total memory (MB):', Math.round(os.totalmem() / (1024 * 1024)));
