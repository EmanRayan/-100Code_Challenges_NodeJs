import express from "express";

const app = express();
let cache = { data: null, expires: 0 };

app.get("/data", (req, res) => {
  const now = Date.now();
  if (cache.data && now < cache.expires) return res.send(cache.data);

  cache.data = { time: new Date().toISOString() };
  cache.expires = now + 5000;
  res.send(cache.data);
});

app.listen(3000, () => console.log("http://localhost:3000"));
