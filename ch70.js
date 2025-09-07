import express from "express";

const app = express();
const server = app.listen(3000, () => console.log("running on 3000"));

process.on("SIGINT", () => {
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});
