import express from "express";
import multer from "multer";

const app = express();
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("avatar"), (req, res) => {
  res.json({ file: req.file.filename });
});

app.listen(3000, () => console.log("http://localhost:3000"));
