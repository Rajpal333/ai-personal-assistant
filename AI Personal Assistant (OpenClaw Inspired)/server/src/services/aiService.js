// const axios = require("axios");
// const { log } = require("../utils/logger");

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`);

//     const res = await axios.post(
//       "http://localhost:11434/api/generate",
//       {
//         model: "phi3:mini",
//         prompt: prompt,
//         stream: false
//       }
//     );

//     const reply = res.data.response;

//     log(`AI reply generated`);

//     return reply;

//   } catch (error) {

//     console.log("Ollama Error:", error.message);

//     return "AI processing...(demo reply)";
//   }

// }

// module.exports = { getAIResponse };




// const axios = require("axios");
// const { log } = require("../utils/logger");

// async function getAIResponse(prompt) {
//   try {

//     log(`AI request: ${prompt}`);

//     const res = await axios.post(
//       "http://localhost:11434/api/generate",
//       {
//         model: "phi3:mini",
//         prompt: prompt,
//         stream: false
//       }
//     );

//     // Full response log (debugging)
//     console.log("Ollama RAW:", res.data);

//     const reply = res.data.response || "No response from AI";

//     log(`AI reply: ${reply}`);

//     return reply;

//   } catch (error) {

//     console.log("Ollama Error:", error.response?.data || error.message);

//     return "⚠️ AI error. Please try again.";

//   }
// }

// module.exports = { getAIResponse };




// const axios = require("axios");
// const { log } = require("../utils/logger");

// const OLLAMA_URL = "http://localhost:11434/api/generate";

// // models priority (light → heavy)
// const MODELS = ["phi3:mini", "tinyllama"];

// async function callModel(model, prompt) {

//   const res = await axios.post(
//     OLLAMA_URL,
//     {
//       model: model,
//       prompt: prompt,
//       stream: false
//     },
//     {
//       timeout: 20000
//     }
//   );

//   return res.data?.response;
// }

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`);

//     let reply = null;

//     for (const model of MODELS) {

//       try {

//         reply = await callModel(model, prompt);

//         if (reply) {

//           log(`AI reply (${model}) generated`);

//           return reply;
//         }

//       } catch (err) {

//         console.log(`Model ${model} failed`);
//       }
//     }

//     return "⚠️ AI couldn't generate a response.";

//   } catch (error) {

//     console.log("Ollama Error:", error.response?.data || error.message);

//     return "⚠️ AI error. Please try again.";
//   }
// }

// module.exports = { getAIResponse };



// const axios = require("axios");
// const { log } = require("../utils/logger");

// const OLLAMA_URL = "http://localhost:11434/api/generate";

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`);

//     const res = await axios.post(
//       OLLAMA_URL,
//       {
//         model: "tinyllama",
//         prompt: prompt,
//         stream: false
//       },
//       {
//         timeout: 20000
//       }
//     );

//     const reply = res.data?.response || "No response from AI";

//     log(`AI reply: ${reply}`);

//     return reply;

//   } catch (error) {

//     console.log("Ollama Error:", error.response?.data || error.message);

//     return "⚠️ AI error. Please try again.";
//   }

// }

// module.exports = { getAIResponse };


// const axios = require("axios");
// const { log } = require("../utils/logger");

// const OLLAMA_URL = "http://localhost:11434/api/generate";

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`);

//     const res = await axios.post(
//       OLLAMA_URL,
//       {
//         model: "tinyllama:latest",
//         prompt: prompt,
//         stream: false
//       },
//       {
//         timeout: 60000
//       }
//     );

//     const reply = res.data?.response || "No response from AI";

//     log(`AI reply generated`);

//     return reply;

//   } catch (error) {

//     console.log("Ollama Error:", error.response?.data || error.message);

//     return "⚠️ AI error. Please try again.";

//   }

// }

// module.exports = { getAIResponse };





// const axios = require("axios");
// const { log } = require("../utils/logger");

// const OLLAMA_URL = "http://127.0.0.1:11434/api/generate";
// const MODEL_NAME = "llama3";

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`);

//     const response = await axios.post(
//       OLLAMA_URL,
//       {
//         model: MODEL_NAME,
//         prompt: prompt,
//         stream: false
//       },
//       {
//         timeout: 120000
//       }
//     );

//     const reply = response?.data?.response?.trim();

//     if (!reply) {
//       log("AI returned empty response");
//       return "I couldn't generate a response.";
//     }

//     log(`AI reply generated`);

//     return reply;

//   } catch (error) {

//     console.error(
//       "Ollama Error:",
//       error?.response?.data || error.message
//     );

//     return "⚠️ AI server not responding. Try again.";
//   }
// }

// module.exports = { getAIResponse };


// const axios = require("axios")
// const { log } = require("../utils/logger")

// const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

// async function getAIResponse(prompt){

// try{

// log(`AI request: ${prompt}`)

// const res = await axios.post(
// OPENROUTER_URL,
// {
// model: process.env.OPENROUTER_MODEL,
// messages:[
// {
// role:"user",
// content:prompt
// }
// ]
// },
// {
// headers:{
// "Authorization":`Bearer ${process.env.OPENROUTER_API_KEY}`,
// "Content-Type":"application/json",
// "HTTP-Referer":"http://localhost:5000",
// "X-Title":"Claw AI Assistant"
// },
// timeout:60000
// }
// )

// const reply = res.data?.choices?.[0]?.message?.content?.trim()

// if(!reply){

// log("AI returned empty response")

// return "AI returned no response."

// }

// log("AI reply generated")

// return reply

// }catch(error){

// console.error(
// "OpenRouter Error:",
// error?.response?.data || error.message
// )

// return "⚠️ AI server error. Please try again."

// }

// }

// module.exports={getAIResponse}






// const axios = require("axios")
// const { log } = require("../utils/logger")

// const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

// async function getAIResponse(prompt) {

//   try {

//     log(`AI request: ${prompt}`)

//     const res = await axios.post(
//       OPENROUTER_URL,
//       {
//         model: process.env.OPENROUTER_MODEL || "meta-llama/llama-3-8b-instruct",

//         messages: [

//           {
//             role: "system",
//             content: `
// You are Claw AI, a powerful personal AI assistant.

// Rules:
// - Your name is Claw AI.
// - Never say you are Google.
// - You understand Hindi and English.
// - Reply in the same language as the user.
// - Be natural like ChatGPT.
// - Be helpful and friendly.
// `
//           },

//           {
//             role: "user",
//             content: prompt
//           }

//         ]

//       },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//           "Content-Type": "application/json",
//           "HTTP-Referer": "http://localhost:5000",
//           "X-Title": "Claw AI Assistant"
//         },
//         timeout: 60000
//       }
//     )

//     const reply = res?.data?.choices?.[0]?.message?.content?.trim()

//     if (!reply) {

//       log("AI returned empty response")

//       return "⚠️ AI couldn't generate a response."

//     }

//     log("AI reply generated")

//     return reply

//   } catch (error) {

//     console.error(
//       "OpenRouter Error:",
//       error?.response?.data || error.message
//     )

//     return "⚠️ AI server error. Please try again."

//   }

// }

// module.exports = { getAIResponse }



// const axios = require("axios")
// const { log } = require("../utils/logger")

// const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

// // memory store (simple in-memory chat history)
// const chatMemory = []

// async function getAIResponse(prompt){

// try{

// log(`AI request: ${prompt}`)

// // save user message
// chatMemory.push({
// role:"user",
// content:prompt
// })

// // limit memory (last 10 messages)
// if(chatMemory.length > 10){
// chatMemory.shift()
// }

// const res = await axios.post(
// OPENROUTER_URL,
// {
// model: process.env.OPENROUTER_MODEL || "mistralai/mistral-7b-instruct:free",

// messages:[
// {
// role:"system",
// content:`
// You are Claw AI, an advanced personal AI assistant.

// Rules:
// - Your name is Claw AI.
// - Never say you are Google.
// - You understand Hindi and English.
// - Reply in the same language as the user.
// - Speak naturally like ChatGPT.
// - Give accurate and clear answers.
// - If you are unsure, say politely that you don't know.
// `
// },

// ...chatMemory

// ]
// },
// {
// headers:{
// Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
// "Content-Type":"application/json",
// "HTTP-Referer":"http://localhost:5000",
// "X-Title":"Claw AI Assistant"
// },
// timeout:60000
// }
// )

// const reply = res?.data?.choices?.[0]?.message?.content?.trim()

// if(!reply){

// log("AI returned empty response")

// return "⚠️ AI couldn't generate a response."

// }

// // save AI reply to memory
// chatMemory.push({
// role:"assistant",
// content:reply
// })

// log("AI reply generated")

// return reply

// }catch(error){

// console.error(
// "OpenRouter Error:",
// error?.response?.data || error.message
// )

// return "⚠️ AI server error. Please try again."

// }

// }

// module.exports={getAIResponse}



const axios = require("axios")
const { log } = require("../utils/logger")

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

let memory = []

async function getAIResponse(prompt){

try{

log(`AI request: ${prompt}`)

memory.push({
role:"user",
content:prompt
})

if(memory.length > 10){
memory.shift()
}

const response = await axios.post(
OPENROUTER_URL,
{
model: process.env.OPENROUTER_MODEL,

messages:[
{
role:"system",
content:`
You are Claw AI.

You are a smart AI assistant similar to ChatGPT.

Rules:
- Your name is Claw AI
- Never say you are Google
- Support Hindi and English
- Reply naturally like ChatGPT
- Give clear and helpful answers
- Avoid weird translations
- Speak friendly and human-like
`
},
...memory
],

temperature:0.7,
max_tokens:700
},
{
headers:{
Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,
"Content-Type":"application/json"
}
}
)

const reply = response?.data?.choices?.[0]?.message?.content

if(!reply){

return "Sorry, I couldn't generate a response."

}

memory.push({
role:"assistant",
content:reply
})

log("AI reply generated")

return reply

}catch(error){

console.error(
"OpenRouter Error:",
error?.response?.data || error.message
)

return "⚠️ AI server error. Please try again."

}

}

module.exports = { getAIResponse }