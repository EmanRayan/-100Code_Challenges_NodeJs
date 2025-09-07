// ch6.js
import fs from "fs";

fs.readFile("data.txt", "utf8", () => {
  console.log("read done");
  setImmediate(() => console.log("after read"));
});
