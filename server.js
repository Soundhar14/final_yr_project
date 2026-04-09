require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');

const http = require('http');
const { Server } = require('socket.io');

// ✅ Create HTTP server
const server = http.createServer(app);

// ✅ Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins (dev only)
    methods: ["GET", "POST"]
  }
});

// ✅ Initialize socket helper
const socket = require('./src/socket');
socket.init(io);

// ❌ REMOVE this (not needed anymore)
// app.set('io', io);

// ✅ Handle socket connections
io.on('connection', (socket) => {
  console.log("🔥 User connected:", socket.id);

  // Join project room
  socket.on('joinProject', (projectId) => {
    socket.join(projectId);
    console.log(`📁 Joined project room: ${projectId}`);
  });

  // Example: leave room (optional)
  socket.on('leaveProject', (projectId) => {
    socket.leave(projectId);
    console.log(`🚪 Left project room: ${projectId}`);
  });

  socket.on('disconnect', () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// ✅ Port
const PORT = process.env.PORT || 7777;

// ✅ Connect DB and start server
connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Failed:", err.message);
    process.exit(1);
  });