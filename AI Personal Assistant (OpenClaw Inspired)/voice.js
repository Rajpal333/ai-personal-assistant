const recognition = new webkitSpeechRecognition();

recognition.onresult = async (event) => {
  const text = event.results[0][0].transcript;

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: text }),
  });

  const data = await res.json();
  console.log(data.reply);

  // speak
  const speech = new SpeechSynthesisUtterance(data.reply);
  speechSynthesis.speak(speech);
};

recognition.start();