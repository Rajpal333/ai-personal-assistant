const TelegramBot = require("node-telegram-bot-api");
const { handleAction } = require("../services/actionService");
const { getAIResponse } = require("../services/aiService");

const token = process.env.TELEGRAM_TOKEN;

if (!token) {
  console.log("❌ Telegram token missing");
} else {
  const bot = new TelegramBot(token, { polling: true });

  console.log("🤖 Telegram Bot Started...");

  bot.on("message", async (msg) => {
    try {
      const text = msg.text;

      if (!text) return;

      const action = await handleAction(text);
      const reply = action || (await getAIResponse(text));

      await bot.sendMessage(msg.chat.id, reply);
    } catch (error) {
      console.log("Telegram Error:", error.message);
    }
  });
}