import { setTimeout as delay } from 'timers/promises';

const controller = new AbortController();
const { signal } = controller;

setTimeout(() => controller.abort(), 1000); // إلغاء بعد 1 ثانية

try {
  await delay(5000, null, { signal });
} catch (err) {
  console.log('Timeout aborted:', err.name); // AbortError
}
