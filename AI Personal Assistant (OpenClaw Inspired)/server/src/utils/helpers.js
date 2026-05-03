function formatMessage(user, text) {

  return {
    user,
    text,
    time: new Date()
  };

}

function delay(ms) {

  return new Promise(resolve => setTimeout(resolve, ms));

}

module.exports = { formatMessage, delay };