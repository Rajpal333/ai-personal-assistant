const Chat = require("../models/Chat")
const { runAI } = require("../services/brain/aiEngine")

const chatHandler = async (req, res) => {

  try {

    const { message } = req.body

    if (!message) {
      return res.status(400).json({
        error: "Message cannot be empty"
      })
    }

    const userId = req.user ? req.user._id : "guest"

    const reply = await runAI(message, userId)

    await Chat.create({
      user: req.user ? req.user._id : null,
      message,
      reply
    })

    res.json({ reply })

  } catch (error) {

    console.error("Chat Error:", error)

    res.status(500).json({
      error: "Chat error ❌"
    })

  }

}

const getChatHistory = async (req, res) => {

  try {

    const chats = await Chat.find({
      user: req.user._id
    }).sort({ createdAt: -1 })

    res.json(chats)

  } catch (error) {

    res.status(500).json({
      error: "History error"
    })

  }

}

module.exports = {
  chatHandler,
  getChatHistory
}