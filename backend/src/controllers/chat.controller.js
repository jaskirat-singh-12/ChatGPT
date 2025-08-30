const chatModel = require("../models/chat.model");

async function createChat(req, res) {
  const { title } = req.body;
  const user = req.user;

  const newChat = await chatModel.create({
    user: user._id,
    message: title
  });

  res.status(201).json({
    success: true,
    data: newChat,
    lastActivity: newChat.lastActivity,
    user: newChat.user
  });
}


module.exports = {
  createChat
};