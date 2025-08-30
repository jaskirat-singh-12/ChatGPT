require("dotenv").config();
const app = require("./src/app");
const {SocketServer} = require("./src/sockets/socket.server");
const http = require("http");

const server = http.createServer(app);
SocketServer(server);

server.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});