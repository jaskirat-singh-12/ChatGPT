const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId,
       ref: "user" },
    content: {
       type: String,
       required: true
    },
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat"
    },
    role: {
      type: String,
      enum: ["user", "model", "system"],
      default: "user"
    }
  },
  { timestamps: true }
);

const MessageModel = mongoose.model("Message", messageSchema);

module.exports = {
  MessageModel
};
