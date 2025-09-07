import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;
const FEATURE_NEW_HOME = process.env.FEATURE_NEW_HOME === "true";

app.get("/", (req, res) => {
  res.send(FEATURE_NEW_HOME ? "New Home" : "Old Home");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
