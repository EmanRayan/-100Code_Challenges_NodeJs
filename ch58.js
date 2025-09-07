import express from "express";
import rateLimit from "express-rate-limit";

const app = express();
const limiter = rateLimit({ windowMs: 60 * 1000, max: 3 });

app.use(limiter);

app.get("/", (req, res) => res.send("Hello with rate limit"));

app.listen(3000, () => console.log("http://localhost:3000"));
