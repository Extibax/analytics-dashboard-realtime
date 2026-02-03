import { Server } from "socket.io";
import { generateEvent, generateSnapshot } from "./mock-generator";

const PORT = 4000;

const io = new Server(PORT, {
  cors: { origin: "*" },
});

console.log(`[Socket.io] Server running on port ${PORT}`);

io.on("connection", (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  // Send initial snapshot
  socket.emit("snapshot", generateSnapshot());

  // Send new events every 2 seconds (simulates ~2M events/day throughput)
  const eventInterval = setInterval(() => {
    const batch = Array.from({ length: 5 }, () => generateEvent());
    socket.emit("events", batch);
  }, 2000);

  // Refresh full snapshot every 30 seconds
  const snapshotInterval = setInterval(() => {
    socket.emit("snapshot", generateSnapshot());
  }, 30000);

  socket.on("disconnect", () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    clearInterval(eventInterval);
    clearInterval(snapshotInterval);
  });
});
