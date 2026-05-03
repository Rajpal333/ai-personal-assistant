const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("AI Personal Assistant is running 🚀");
});

// 🤖 START BOTS HERE (IMPORTANT 🔥)
require("./bots/telegramBot");
// require("./bots/whatsappBot");

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found ❌" });
});

module.exports = app;