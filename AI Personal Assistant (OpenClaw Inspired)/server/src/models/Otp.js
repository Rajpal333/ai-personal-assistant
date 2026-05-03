const mongoose = require("mongoose");

/**
 * OTP Schema
 * Supports multiple purposes: registration, login, password reset
 * Can store temporary data for registration
 * Future-ready for linking with userId
 */
const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },

    otp: {
      type: String,
      required: [true, "OTP is required"],
    },

    purpose: {
      type: String,
      enum: ["register", "login", "forgot"],
      required: [true, "OTP purpose is required"],
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // optional: link OTP to a user
    },

    expiresAt: {
      type: Date,
      required: true,
      default: () => new Date(+new Date() + 10 * 60 * 1000), // default 10 minutes
    },

    tempData: {
      type: Object, // optional: store temporary registration data
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

// Optional: Auto-delete expired OTPs using TTL index
otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Otp", otpSchema); 