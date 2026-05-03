// import React,{useState} from "react"
// import { Send,Paperclip } from "lucide-react"
// import VoiceButton from "../voice/VoiceButton"
// import { motion } from "framer-motion"

// const ChatInput = ({onSend}) => {

// const [text,setText] = useState("")

// const handleSend = ()=>{

// if(!text.trim()) return

// onSend(text)

// setText("")

// }

// return (

// <div className="p-4 border-t border-slate-800 bg-[#050510]">

// <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2">

// <button className="text-gray-400 hover:text-purple-400">
// <Paperclip size={18}/>
// </button>

// <input
// value={text}
// onChange={(e)=>setText(e.target.value)}
// onKeyDown={(e)=>e.key==="Enter" && handleSend()}
// placeholder="Ask Claw AI anything..."
// className="flex-1 bg-transparent outline-none text-white"
// />

// <VoiceButton onText={onSend}/>

// <motion.button
// whileTap={{scale:0.9}}
// onClick={handleSend}
// className="bg-purple-600 p-2 rounded-lg hover:bg-purple-500"
// >

// <Send size={18}/>

// </motion.button>

// </div>

// </div>

// )

// }

// export default ChatInput





import React, { useState } from "react"
import { Send, Paperclip } from "lucide-react"
import { motion } from "framer-motion"
import VoiceButton from "../voice/VoiceButton"

const ChatInput = ({ onSend }) => {

const [text,setText] = useState("")

const handleSend = () => {

if(!text.trim()) return

onSend(text)

setText("")

}

return (

<div className="p-4 border-t border-[#1c2030] bg-[#050510]">

<div className="flex items-center gap-3 bg-[#0b0f19] border border-[#1c2030] rounded-xl px-3 py-2 shadow-lg">

{/* ATTACH BUTTON */}

<button className="text-gray-400 hover:text-purple-400 transition">

<Paperclip size={18}/>

</button>

{/* INPUT */}

<input

value={text}

onChange={(e)=>setText(e.target.value)}

onKeyDown={(e)=>e.key === "Enter" && handleSend()}

placeholder="Ask Claw AI anything..."

className="flex-1 bg-transparent outline-none text-white placeholder-gray-500"

/>

{/* VOICE BUTTON */}

<VoiceButton onText={onSend}/>

{/* SEND BUTTON */}

<motion.button

whileTap={{scale:0.85}}

onClick={handleSend}

className="bg-purple-600 hover:bg-purple-500 p-2 rounded-lg transition"

>

<Send size={18}/>

</motion.button>

</div>

</div>

)

}

export default ChatInput