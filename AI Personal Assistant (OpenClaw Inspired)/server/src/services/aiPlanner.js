const axios = require("axios");

async function planAction(message) {

  try {

    const prompt = `
You are an AI assistant.

Decide if the user message needs an action.

Available actions:

open_google
open_youtube
open_github
google_search
youtube_search
open_calculator
open_notepad

Reply ONLY JSON.

Example:

User: open google
AI: {"action":"open_google"}

User: search node js
AI: {"action":"google_search","query":"node js"}

User: hello
AI: {"action":"chat"}

User message: ${message}
`;

    const res = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "phi3",
        prompt,
        stream: false
      }
    );

    const text = res.data.response.trim();

    return JSON.parse(text);

  } catch (err) {

    console.log("Planner error:", err.message);

    return { action: "chat" };

  }

}

module.exports = { planAction };