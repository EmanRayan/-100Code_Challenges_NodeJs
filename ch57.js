import express from "express";

const app = express();

app.get("/sanitize", (req, res) => {
  const name = req.query.name || "";
  const safe = String(name).replace(/[&<>"']/g, c => (
    { "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]
  ));
  res.send(`Hello ${safe}`);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
