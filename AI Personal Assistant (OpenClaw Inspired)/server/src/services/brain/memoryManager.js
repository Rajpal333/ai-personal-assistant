const memory = {}

function saveMemory(userId, message, reply) {

  if (!memory[userId]) {
    memory[userId] = []
  }

  memory[userId].push({
    message,
    reply,
    time: new Date()
  })

  if (memory[userId].length > 10) {
    memory[userId].shift()
  }

}

function getMemory(userId) {

  return memory[userId] || []

}

module.exports = {
  saveMemory,
  getMemory
}