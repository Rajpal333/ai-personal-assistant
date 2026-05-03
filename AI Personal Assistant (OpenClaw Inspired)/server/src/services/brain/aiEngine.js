const { detectIntent } = require("./intentDetector")
const { saveMemory, getMemory } = require("./memoryManager")
const { processAction } = require("../actionService")
const { getAIResponse } = require("../aiService")

async function runAI(message, userId) {

  const intent = detectIntent(message)

  // Try action first
  if (intent !== "chat") {

    const actionResult = await processAction(message)

    if (actionResult) {

      saveMemory(userId, message, actionResult)

      return actionResult
    }
  }

  // Otherwise use AI
  const history = getMemory(userId)

  const context = history
    .map(h => `User:${h.message} AI:${h.reply}`)
    .join("\n")

  const prompt = `
Conversation history:
${context}

User: ${message}
AI:
`

  const aiReply = await getAIResponse(prompt)

  saveMemory(userId, message, aiReply)

  return aiReply

}

module.exports = { runAI }