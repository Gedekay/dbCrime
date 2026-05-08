module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Connecté");

    socket.on(
      "new-criminal",
      (data) => {
        io.emit(
          "criminal-added",
          data
        );
      }
    );
  });
};