const nodemailer = require("nodemailer");

const sendOTPEmail = async (email, otp) => {
  try {
    // 1️⃣ Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // Use Gmail
      auth: {
        user: process.env.EMAIL_USER, // Your Gmail address
        pass: process.env.EMAIL_PASS, // App password or Gmail password
      },
    });

    // 2️⃣ Mail options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      html: `<h3>Your OTP is: <b>${otp}</b></h3>`, // HTML email
    };

    // 3️⃣ Send email
    await transporter.sendMail(mailOptions);

    console.log("OTP sent successfully ✅");
    return true; // success
  } catch (error) {
    console.error("Email error:", error.message);
    return false; // failed
  }
};

module.exports = { sendOTPEmail };