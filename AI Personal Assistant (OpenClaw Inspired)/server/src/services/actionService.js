const { handleAction } = require("../actions/actionHandler");

async function processAction(message) {

  const result = await handleAction(message);

  return result;

}

module.exports = { processAction };