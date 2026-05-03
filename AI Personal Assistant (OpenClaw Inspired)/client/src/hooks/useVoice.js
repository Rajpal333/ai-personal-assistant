import { useState } from "react"

const useVoice = () => {

const [listening, setListening] = useState(false)

const startListening = (onResult) => {

if (!window.webkitSpeechRecognition) {

alert("Voice not supported")

return

}

const recognition = new window.webkitSpeechRecognition()

recognition.lang = "en-IN"

recognition.start()

setListening(true)

recognition.onresult = (event) => {

const text = event.results[0][0].transcript

onResult(text)

setListening(false)

}

recognition.onerror = () => {

setListening(false)

}

}

return {

listening,
startListening

}

}

export default useVoice