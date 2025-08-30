const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const { generateResponse } = require("../service/ai.service");
const { MessageModel } = require("../models/message.model");
const { findById } = require("../models/user.model");



function SocketServer(httpServer){
  const io = new Server(httpServer);
  io.use(async (socket, next) => {
    const cookies = cookie.parse(socket.handshake.headers.cookie || '');
    console.log(cookies);
    if(!cookies.token) {
      return next(new Error("Authentication error"));
    }

    try {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
      socket.user = decoded;
      next();
    } catch (error) {
      return next(new Error("Authentication error"));
      
    }
  });

  io.on("connection", (socket) => {
    console.log("New client connected", socket.user);

    socket.on("ai-message", async (messageText) => {

      await MessageModel.create({
        user: socket.user._id,
        content: messageText,
        chat: messageText.chat,
        role: "user"
      });
      // console.log(messageText.value);

      const chatHistory = (await MessageModel.find({
        chat: messageText.chat
      }).sort({ createdAt: -1 }).limit(10).lean()).reverse();

      const response = await generateResponse(chatHistory.map(
        item => {
          return {
            role: item.role,
            parts: [{ text: item.content }]
          }
        }
      ));

      await MessageModel.create({
        user: socket.user._id,
        content: response,
        chat: response.content,
        role: "model"
      });

      socket.emit("ai-response", {
        content: response,
        chat: messageText.chat,
      });
    });
  });


}

module.exports = {
  SocketServer
};
