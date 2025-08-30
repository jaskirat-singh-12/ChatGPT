const express = require("express");
const connectDB = require("./db/db");

// ROUTES
const AuthRoutes = require("./routes/auth.route");
const ChatsRoutes = require("./routes/chats.route");
const cookieParser = require("cookie-parser");



const app = express()
app.use(cookieParser());

app.use(express.json())
connectDB();

app.use("/api/auth", AuthRoutes);
app.use("/api/chats", ChatsRoutes);


module.exports = app; 