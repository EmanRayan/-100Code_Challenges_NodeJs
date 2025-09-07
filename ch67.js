import http from "http";
import { Server } from "socket.io";

const server = http.createServer();
const io = new Server(server);

io.on("connection", socket => {
  socket.on("join", room => socket.join(room));
  socket.on("msg", ({ room, msg }) => io.to(room).emit("msg", msg));
});

server.listen(3011, () => console.log("socket.io on 3011"));
