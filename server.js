require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");

const { Server } = require(
  "socket.io"
);

const sequelize =
  require("./config/db");

require("./models");

const app = express();

const server =
  http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

require(
  "./sockets/notificationSocket"
)(io);

app.use(cors());

app.use(express.json());

app.use(
  "/uploads",
  express.static("uploads")
);

app.use(
  "/auth",
  require("./routes/authRoutes")
);

app.use(
  "/admin",
  require("./routes/adminRoutes")
);

app.use(
  "/commissariat",
  require(
    "./routes/commissariatRoutes"
  )
);

app.use(
  "/observateur",
  require(
    "./routes/observateurRoutes"
  )
);

sequelize.sync().then(() => {
  server.listen(
    process.env.PORT,
    () => {
      console.log(
        "Serveur démarré"
      );
    }
  );
});