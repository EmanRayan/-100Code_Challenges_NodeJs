// ch83-serviceB.js
import express from "express";
const app = express();

app.get("/sum", (req, res) => {
  const a = Number(req.query.a || 0);
  const b = Number(req.query.b || 0);
  res.json({ sum: a + b });
});

app.listen(4000, () => console.log("Service B running on http://localhost:4000"));
