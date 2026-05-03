const mongoose = require("mongoose");

/**
 * User Schema
 * Designed to be scalable and future-proof.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    age: {
      type: Number,
      min: [0, "Age must be a positive number"],
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },

    mobile: {
      type: String,
      default: null,
    },

    profileImage: {
      type: String,
      default: null, // Future enhancement: store image URL
    },

    isAdmin: {
      type: Boolean,
      default: false, // For future role-based access
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt
  }
);

// Optional: Index for faster email lookup
// userSchema.index({ email: 1 });

module.exports = mongoose.model("User", userSchema);