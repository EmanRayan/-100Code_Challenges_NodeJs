import { exec } from "child_process";

exec("dir", (err, stdout) => {
  if (err) throw err;
  console.log("stdout length:", stdout.length);
});
