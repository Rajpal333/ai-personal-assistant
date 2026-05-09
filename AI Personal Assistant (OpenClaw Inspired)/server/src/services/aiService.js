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