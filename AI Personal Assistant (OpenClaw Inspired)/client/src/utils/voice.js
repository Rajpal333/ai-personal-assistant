export const startSpeechRecognition = (onResult) => {

if (!window.webkitSpeechRecognition) {

alert("Speech recognition not supported")

return

}

const recognition = new window.webkitSpeechRecognition()

recognition.lang = "en-IN"

recognition.interimResults = false

recognition.start()

recognition.onresult = (event) => {

const transcript = event.results[0][0].transcript

onResult(transcript)

}

recognition.onerror = (err) => {

console.error("Voice error:", err)

}

}