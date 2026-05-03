const mongoose = require("mongoose");

/**
 * Connects to MongoDB using environment variable MONGO_URI.
 * Handles errors gracefully and exits process if connection fails.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1); // Exit process if DB connection fails
  }

  // Optional: Handle Mongoose connection events
  mongoose.connection.on("disconnected", () => {
    console.warn("⚠️ MongoDB disconnected!");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("🔄 MongoDB reconnected!");
  });
};

module.exports = connectDB;