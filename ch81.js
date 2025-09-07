// Pseudocode (Redis caching)
import express from "express";
import Redis from "ioredis";

const app = express();
const redis = new Redis();

app.get("/posts", async (req, res) => {
  const cached = await redis.get("posts");
  if (cached) return res.send(JSON.parse(cached));

  // Simulate DB query
  const postsFromDB = [{ id: 1, title: "Post 1" }];
  
  await redis.set("posts", JSON.stringify(postsFromDB), "EX", 60); // TTL 60s
  res.send(postsFromDB);
});

app.listen(3000, () => console.log("http://localhost:3000/posts"));
