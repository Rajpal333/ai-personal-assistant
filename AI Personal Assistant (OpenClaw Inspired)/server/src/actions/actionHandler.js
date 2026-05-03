const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");
const { log } = require("../utils/logger");

const includesAny = (msg, keywords) => {
  return keywords.some((word) => msg.includes(word));
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function handleAction(message) {

  const msg = message.toLowerCase();

  log(`Action check: ${msg}`);

  const open = (await import("open")).default;

  // EMAIL
  if (includesAny(msg, ["send email"])) {

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "AI Mail",
      text: "Sent by AI 🚀",
    });

    log("Email sent");

    return "Email sent ✅";
  }

  // OPEN SITES

  if (includesAny(msg, ["open google"])) {
    await open("https://google.com");
    log("Opened Google");
    return "Google opened 🌐";
  }

  if (includesAny(msg, ["open youtube"])) {
    await open("https://youtube.com");
    log("Opened YouTube");
    return "YouTube opened ▶️";
  }

  if (includesAny(msg, ["open instagram"])) {
    await open("https://instagram.com");
    log("Opened Instagram");
    return "Instagram opened 📸";
  }

  if (includesAny(msg, ["open telegram"])) {
    await open("https://web.telegram.org");
    log("Opened Telegram");
    return "Telegram opened ✈️";
  }

  if (includesAny(msg, ["open whatsapp"])) {
    await open("https://web.whatsapp.com");
    log("Opened WhatsApp");
    return "WhatsApp opened 💬";
  }

  if (includesAny(msg, ["open github"])) {
    await open("https://github.com");
    log("Opened GitHub");
    return "GitHub opened 💻";
  }

  if (includesAny(msg, ["open facebook"])) {
    await open("https://facebook.com");
    log("Opened Facebook");
    return "Facebook opened 📘";
  }

  // GOOGLE SEARCH

  if (msg.startsWith("search ")) {

    const query = msg.replace("search ", "");

    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    await open(url);

    log(`Google search: ${query}`);

    return `Searching Google for "${query}" 🔍`;
  }

  // YOUTUBE SEARCH

  if (msg.startsWith("play ")) {

    const query = msg.replace("play ", "");

    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

    await open(url);

    log(`YouTube search: ${query}`);

    return `Searching YouTube for "${query}" ▶️`;
  }

  // CREATE FILE

  if (includesAny(msg, ["create file"])) {

    const filePath = path.join(__dirname, "../../test.txt");

    fs.writeFileSync(filePath, "AI created file 📄");

    log("File created");

    return "File created 📄";
  }

  // TIME / DATE

  if (includesAny(msg, ["time", "date"])) {

    const now = new Date().toString();

    log("Returned time/date");

    return now;
  }

  // SYSTEM COMMANDS

  if (includesAny(msg, ["open calculator"])) {

    await open("calc");

    log("Calculator opened");

    return "Calculator opened 🧮";
  }

  if (includesAny(msg, ["open notepad"])) {

    await open("notepad");

    log("Notepad opened");

    return "Notepad opened 📝";
  }

  return null;
}

module.exports = { handleAction };