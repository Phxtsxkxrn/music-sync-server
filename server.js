const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// serve static files
app.use(express.static(__dirname));

io.on("connection", (socket) => {
  socket.on("join-room", (room) => {
    socket.join(room);
  });

  socket.on("play-video", ({ room, videoId }) => {
    io.to(room).emit("play-video", videoId);
  });
});

// 🔥 สำคัญมาก ต้องใช้ PORT ของ Render
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});