const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const { getAIResponse } = require("../services/aiService");

const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "clawlite-session",
  }),

  puppeteer: {
    headless: false,

    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
  },
});

// QR
client.on("qr", (qr) => {
  console.log("📱 Scan QR Code:");
  qrcode.generate(qr, { small: true });
});

// Ready
client.on("ready", () => {
  console.log("✅ WhatsApp Bot Ready!");
});

// Message
client.on("message", async (message) => {
  try {
    const reply = await getAIResponse(message.body);
    await message.reply(reply);
  } catch (err) {
    console.error("❌ Error:", err);
  }
});

// Errors
client.on("auth_failure", () => {
  console.log("❌ Auth Failed → Delete session");
});

client.on("disconnected", (reason) => {
  console.log("❌ Disconnected:", reason);
});

client.initialize();