import path from 'path';

const filePath = '/Users/Eman/Documents/data.txt';
console.log('File name:', path.basename(filePath));
console.log('Directory name:', path.dirname(filePath));
console.log('Extension:', path.extname(filePath));
