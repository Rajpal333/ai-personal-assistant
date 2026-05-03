const express = require("express");
const router = express.Router();

const { chatHandler, getChatHistory } = require("../controllers/chatController");
const { protect } = require("../middleware/authMiddleware");

// Send a chat message
router.post("/", protect, chatHandler);
// router.post("/", chatHandler);


// Get chat history for logged-in user
router.get("/history", protect, getChatHistory);
// router.get("/history", getChatHistory);

module.exports = router;

