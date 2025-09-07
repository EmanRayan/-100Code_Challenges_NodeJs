import User from './User.js';
const u = await User.create({ email: 'test@example.com' });
const found = await User.findOne({ email: 'test@example.com' });
await User.updateOne({ email: 'test@example.com' }, { email: 'new@example.com' });
await User.deleteOne({ email: 'new@example.com' });
