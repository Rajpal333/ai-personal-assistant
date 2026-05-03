const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect routes → only accessible with valid JWT
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header (Bearer token)
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // No token found
    if (!token) {
      return res.status(401).json({ message: "Not authorized ❌" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request object (exclude password)
    req.user = await User.findById(decoded.userId).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found ❌" });
    }

    next(); // allow access
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    res.status(401).json({ message: "Token failed ❌" });
  }
};

module.exports = { protect };