import cluster from "cluster";
import os from "os";
import http from "http";

if (cluster.isPrimary) {
  const cpus = os.cpus().length;
  console.log("Primary PID:", process.pid);
  for (let i = 0; i < cpus; i++) cluster.fork();
} else {
  http.createServer((req, res) => res.end(`Worker ${process.pid}`))
      .listen(3000);
  console.log("Worker PID:", process.pid);
}
