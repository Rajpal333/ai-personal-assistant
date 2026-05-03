const User = require("../models/User");
const Otp = require("../models/Otp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendOTPEmail } = require("../services/emailService");

// Helper: generate JWT token
const generateToken = (user) =>
  jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

// Helper: generate 6-digit OTP
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

// 🔥 REGISTER: send OTP
const register = async (req, res) => {
  try {
    const { name, email, password, age, gender, mobile } = req.body;

    if (await User.findOne({ email }))
      return res.status(400).json({ error: "User already exists ❌" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

    await Otp.create({
      email,
      otp,
      purpose: "register",
      expiresAt,
      tempData: { name, password: hashedPassword, age, gender, mobile },
    });

    const emailStatus = await sendOTPEmail(email, otp);
    if (!emailStatus)
      return res.status(500).json({ error: "Email send failed ❌" });

    res.json({ message: "OTP sent for registration ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Register error ❌" });
  }
};

// 🔥 VERIFY REGISTER OTP
const verifyRegisterOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const otpRecord = await Otp.findOne({ email, otp, purpose: "register" });
    if (!otpRecord) return res.status(400).json({ error: "Invalid OTP ❌" });
    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ error: "OTP expired ⌛" });

    const { name, password, age, gender, mobile } = otpRecord.tempData;

    const user = await User.create({ email, name, password, age, gender, mobile });

    await Otp.deleteMany({ email });

    res.json({ message: "Registration successful ✅", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OTP verify error ❌" });
  }
};

// 🔥 LOGIN: send OTP
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found ❌" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Wrong password ❌" });

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.create({ email, otp, purpose: "login", expiresAt });

    const emailStatus = await sendOTPEmail(email, otp);
    if (!emailStatus)
      return res.status(500).json({ error: "Email send failed ❌" });

    res.json({ message: "OTP sent for login ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login error ❌" });
  }
};

// 🔥 VERIFY LOGIN OTP + JWT
const verifyLoginOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const otpRecord = await Otp.findOne({ email, otp, purpose: "login" });
    if (!otpRecord) return res.status(400).json({ error: "Invalid OTP ❌" });
    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ error: "OTP expired ⌛" });

    const user = await User.findOne({ email });
    await Otp.deleteMany({ email });

    const token = generateToken(user);
    res.json({ message: "Login successful ✅", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OTP verify error ❌" });
  }
};

// 🔥 FORGOT PASSWORD: send OTP
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found ❌" });

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await Otp.create({ email, otp, purpose: "forgot", expiresAt });

    const emailStatus = await sendOTPEmail(email, otp);
    if (!emailStatus)
      return res.status(500).json({ error: "Email send failed ❌" });

    res.json({ message: "OTP sent for password reset ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Forgot password error ❌" });
  }
};

// 🔥 RESET PASSWORD
const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const otpRecord = await Otp.findOne({ email, otp, purpose: "forgot" });
    if (!otpRecord) return res.status(400).json({ error: "Invalid OTP ❌" });
    if (otpRecord.expiresAt < new Date())
      return res.status(400).json({ error: "OTP expired ⌛" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.updateOne({ email }, { password: hashedPassword });

    await Otp.deleteMany({ email });

    res.json({ message: "Password reset successful ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Reset error ❌" });
  }
};

module.exports = {
  register,
  verifyRegisterOtp,
  login,
  verifyLoginOtp,
  forgotPassword,
  resetPassword,
};