// ch99.js
import express from "express";
import Redis from "ioredis";

const app = express();
const redis = new Redis(); // اتصل بـ Redis على localhost:6379

// Middleware: Rate Limiting per IP
app.use(async (req, res, next) => {
  const ip = req.ip; // كل IP عنده bucket خاص
  const key = `rate:${ip}`;
  const now = Date.now();

  // جلب البيانات من Redis
  const data = await redis.hgetall(key);
  let tokens = data.tokens ? parseFloat(data.tokens) : 10; // عدد tokens الحالي
  let last = data.last ? parseInt(data.last) : now;       // آخر تحديث

  const elapsed = (now - last) / 1000; // الوقت بالثواني منذ آخر طلب
  tokens = Math.min(tokens + elapsed * 1, 10); // refill rate = 1 r/s, max burst = 10
  last = now;

  if (tokens >= 1) {
    tokens -= 1; // استهلاك token
    await redis.hmset(key, { tokens, last });
    next(); // السماح للطلب
  } else {
    await redis.hmset(key, { tokens, last });
    res.status(429).send("Too Many Requests"); // رفض الطلب
  }
});

// Route تجريبي
app.get("/", (req, res) => {
  res.send("Hello, world!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
