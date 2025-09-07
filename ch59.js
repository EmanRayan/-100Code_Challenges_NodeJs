import express from "express";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser("secret"));

app.get("/set", (req, res) => {
  res.cookie("sid", "123", { signed: true });
  res.send("cookie set");
});

app.get("/get", (req, res) => {
  res.send(req.signedCookies.sid || "no sid");
});

app.listen(3000, () => console.log("http://localhost:3000"));
