function detectIntent(message) {

  const msg = message.toLowerCase()

  if (msg.includes("open"))
    return "open"

  if (msg.startsWith("search"))
    return "search"

  if (msg.startsWith("play"))
    return "youtube"

  if (msg.includes("time") || msg.includes("date"))
    return "time"

  if (msg.includes("email"))
    return "email"

  if (msg.includes("create file"))
    return "file"

  return "chat"

}

module.exports = { detectIntent }