import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const schema = z.object({ email: z.string().email(), age: z.number().int().positive() });

app.post("/validate", (req, res) => {
  const parse = schema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.errors });
  res.json({ ok: true });
});
app.listen(3000);
