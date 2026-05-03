const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../logs");
const logFile = path.join(logDir, "server.log");

// create folder if not exists
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

function log(message) {

  const time = new Date().toISOString();
  const logMessage = `[${time}] ${message}\n`;

  console.log(logMessage);

  fs.appendFileSync(logFile, logMessage);

}

module.exports = { log };