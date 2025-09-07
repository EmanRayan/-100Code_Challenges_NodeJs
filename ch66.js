import http from "http";
import { WebSocketServer } from "ws";

const server = http.createServer();
const wss = new WebSocketServer({ server });

wss.on("connection", ws => {
  ws.on("message", msg => ws.send("server:" + msg));
});

server.listen(3013, () => console.log("ws://localhost:3013"));
