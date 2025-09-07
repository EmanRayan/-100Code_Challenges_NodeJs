import express from "express";
import bcrypt from "bcrypt";

const app = express();
app.use(express.json());

app.post("/register", async (req, res) => {
  const { pass } = req.body;
  const hash = await bcrypt.hash(pass, 10);
  res.json({ hash });
});

app.post("/check", async (req, res) => {
  const { pass, hash } = req.body;
  const ok = await bcrypt.compare(pass, hash);
  res.json({ ok });
});

app.listen(3000, () => console.log("http://localhost:3000"));
