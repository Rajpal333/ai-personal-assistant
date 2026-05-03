const express = require("express");
const {
  register,
  verifyRegisterOtp,
  login,
  verifyLoginOtp,
  forgotPassword,
  verifyForgotOtp,
  resetPassword,
} = require("../controllers/authController");

const router = express.Router();

// ----------------- Registration -----------------
router.post("/register", register);               // Register user
router.post("/verify-register-otp", verifyRegisterOtp); // Verify OTP for registration

// ----------------- Login -----------------
router.post("/login", login);                     // Login user
router.post("/verify-login-otp", verifyLoginOtp); // Verify OTP for login

// ----------------- Password Management -----------------
router.post("/forgot-password", forgotPassword); // Request password reset
router.post("/reset-password", resetPassword);   // Reset password with token

module.exports = router;