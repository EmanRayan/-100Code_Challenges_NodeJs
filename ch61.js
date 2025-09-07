import express from "express";
import jwt from "jsonwebtoken";

const app = express();

const verifyJWT = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.sendStatus(401);
  const token = auth.split(" ")[1];
  try {
    req.user = jwt.verify(token, "jwtsecret");
    next();
  } catch {
    res.sendStatus(403);
  }
};

app.get("/protected", verifyJWT, (req, res) => {
  res.json({ ok: true, user: req.user });
});

app.listen(3000, () => console.log("http://localhost:3000"));
