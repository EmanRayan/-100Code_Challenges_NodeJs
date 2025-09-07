import express from "express";

const app = express();

app.get("/csrf", (req, res) => {
  res.send("CSRF allows attackers to trick browsers into sending requests with cookies. Mitigation: CSRF tokens or SameSite cookies.");
});

app.listen(3000, () => console.log("http://localhost:3000"));

