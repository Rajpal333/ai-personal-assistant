const mongoose = require("mongoose");

/**
 * Chat Schema
 * Stores messages from users and replies from AI
 * Supports both registered users and guests
 */
const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // null for guest users
    },

    message: {
      type: String,
      required: [true, "Message cannot be empty"],
      trim: true,
    },

    reply: {
      type: String,
      required: [true, "Reply cannot be empty"],
      trim: true,
    },

    sessionId: {
      type: String,
      default: null, // optional: for session tracking
    },

    metadata: {
      type: Object,
      default: {}, // optional: future use, e.g., intent, sentiment
    },
  },
  {
    timestamps: true, // createdAt and updatedAt auto
  }
);

// Optional: index for faster user chat retrieval
chatSchema.index({ userId: 1, createdAt: -1 });

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;