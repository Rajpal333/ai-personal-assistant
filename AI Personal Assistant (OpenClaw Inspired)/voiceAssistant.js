// const readline = require("readline");
// const say = require("say");

// const { getAIResponse } = require("../services/aiService");
// const { handleAction } = require("../services/actionService");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

// console.log("🎤 Voice Assistant Started (type your voice command)");

// rl.on("line", async (input) => {
//   try {
//     console.log("🗣 You:", input);

//     const action = await handleAction(input);
//     const reply = action || (await getAIResponse(input));

//     console.log("🤖 AI:", reply);

//     // Speak
//     say.speak(reply);
//   } catch (err) {
//     console.log("❌ Voice Error:", err);
//   }
// });




// const mic = require("mic");
// const fs = require("fs");
// const OpenAI = require("openai");
// const say = require("say");

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const micInstance = mic({
//   rate: "16000",
//   channels: "1",
//   debug: false,
//   fileType: "wav",
// });

// const micInputStream = micInstance.getAudioStream();

// const outputFile = "voice.wav";
// const writeStream = fs.createWriteStream(outputFile);

// micInputStream.pipe(writeStream);

// console.log("🎤 बोलो (Recording...)");

// // Start recording
// micInstance.start();

// // Stop after 5 sec
// setTimeout(async () => {
//   micInstance.stop();
//   console.log("⏹️ Recording stopped");

//   try {
//     // Convert speech → text
//     const transcription = await openai.audio.transcriptions.create({
//       file: fs.createReadStream(outputFile),
//       model: "gpt-4o-mini-transcribe",
//     });

//     console.log("🧠 You said:", transcription.text);

//     // AI response
//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [{ role: "user", content: transcription.text }],
//     });

//     const reply = response.choices[0].message.content;

//     console.log("🤖 AI:", reply);

//     // Speak response
//     say.speak(reply);

//   } catch (err) {
//     console.error("❌ Error:", err);
//   }

// }, 5000);



// const mic = require("mic");
// const fs = require("fs");
// const OpenAI = require("openai");
// const say = require("say");

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const micInstance = mic({
//   rate: "16000",
//   channels: "1",
//   debug: false,
//   fileType: "wav",
// });

// const micInputStream = micInstance.getAudioStream();

// const outputFile = "voice.wav";
// const writeStream = fs.createWriteStream(outputFile);

// micInputStream.pipe(writeStream);

// console.log("🎤 बोलो (Recording...)");

// micInstance.start();

// // 5 sec recording
// setTimeout(async () => {
//   micInstance.stop();
//   console.log("⏹️ Recording stopped");

//   try {
//     const transcription = await openai.audio.transcriptions.create({
//       file: fs.createReadStream(outputFile),
//       model: "gpt-4o-mini-transcribe",
//     });

//     console.log("🧠 You said:", transcription.text);

//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [{ role: "user", content: transcription.text }],
//     });

//     const reply = response.choices[0].message.content;

//     console.log("🤖 AI:", reply);

//     say.speak(reply);

//   } catch (err) {
//     console.error("❌ Error:", err);
//   }

// }, 5000);



// require("dotenv").config();

// const mic = require("mic");
// const fs = require("fs");
// const OpenAI = require("openai");
// const say = require("say");

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const outputFile = "voice.wav";

// const micInstance = mic({
//   rate: "16000",
//   channels: "1",
//   debug: false,
//   fileType: "wav",
// });

// const micInputStream = micInstance.getAudioStream();
// const writeStream = fs.createWriteStream(outputFile);

// // pipe audio
// micInputStream.pipe(writeStream);

// console.log("🎤 बोलो (Recording 5 sec...)");

// micInstance.start();

// // stop after 5 sec
// setTimeout(() => {
//   micInstance.stop();
//   console.log("⏹️ Recording stopped");
// }, 5000);

// // 🔥 IMPORTANT: jab file save ho jaye tab process karo
// writeStream.on("finish", async () => {
//   try {
//     console.log("📁 Audio saved, processing...");

//     // 🎧 Speech to Text
//     const transcription = await openai.audio.transcriptions.create({
//       file: fs.createReadStream(outputFile),
//       model: "gpt-4o-mini-transcribe",
//     });

//     console.log("🧠 You said:", transcription.text);

//     // 🤖 AI Response
//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         { role: "system", content: "You are a smart AI assistant." },
//         { role: "user", content: transcription.text },
//       ],
//     });

//     const reply = response.choices[0].message.content;

//     console.log("🤖 AI:", reply);

//     // 🔊 Voice output
//     say.speak(reply);

//   } catch (err) {
//     console.error("❌ Error:", err.message);
//   }
// });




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