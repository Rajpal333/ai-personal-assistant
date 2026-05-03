const mic = require("mic");
const fs = require("fs");
const say = require("say");

const { getAIResponse } = require("../services/aiService");

const outputFile = "voice.wav";

const micInstance = mic({
  rate: "16000",
  channels: "1",
  fileType: "wav",
});

const micInputStream = micInstance.getAudioStream();
const writeStream = fs.createWriteStream(outputFile);

micInputStream.pipe(writeStream);

console.log("🎤 बोलो (5 seconds recording)");

micInstance.start();

setTimeout(() => {

  micInstance.stop();

  console.log("⏹ Recording stopped");

}, 5000);

writeStream.on("finish", async () => {

  console.log("📁 Audio saved");

  // अभी demo text
  const userText = "hello AI";

  console.log("🧠 User:", userText);

  const reply = await getAIResponse(userText);

  console.log("🤖 AI:", reply);

  say.speak(reply);

});