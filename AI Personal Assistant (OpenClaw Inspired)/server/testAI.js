const { getAIResponse } = require("./src/services/aiService");

async function test() {

  console.log("Testing AI...\n");

  const reply = await getAIResponse("open google");

  console.log("AI Reply:\n");

  console.log(reply);

}

test();