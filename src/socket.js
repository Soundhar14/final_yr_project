let io;

exports.init = (_io) => {
  io = _io;
};

exports.getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }
  return io;
};