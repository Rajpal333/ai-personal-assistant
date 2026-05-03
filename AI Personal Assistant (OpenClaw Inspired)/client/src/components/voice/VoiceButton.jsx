// import { Mic } from "lucide-react"

// export default function VoiceButton({onText}){

// const startVoice = ()=>{

// const recognition = new window.webkitSpeechRecognition()

// recognition.lang = "en-IN"

// recognition.onresult = (event)=>{

// const text = event.results[0][0].transcript

// onText(text)

// }

// recognition.start()

// }

// return(

// <button
// onClick={startVoice}
// className="bg-purple-600 p-3 rounded-lg hover:bg-purple-500"
// >

// <Mic size={18}/>

// </button>

// )

// }



import React from "react"
import { Mic } from "lucide-react"
import { motion } from "framer-motion"

const VoiceButton = ({ onText }) => {

const startVoice = () => {

const recognition = new window.webkitSpeechRecognition()

recognition.lang = "en-IN"

recognition.onresult = (event) => {

const text = event.results[0][0].transcript

onText(text)

}

recognition.start()

}

return (

<motion.button

whileTap={{scale:0.9}}

onClick={startVoice}

className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-lg shadow-lg hover:opacity-90"

>

<Mic size={18}/>

</motion.button>

)

}

export default VoiceButton