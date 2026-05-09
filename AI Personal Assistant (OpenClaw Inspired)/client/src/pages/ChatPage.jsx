import React, { useEffect, useState } from "react"

import { sendMessage, getChatHistory } from "../api/chatApi"

import Sidebar from "../components/layout/Sidebar"
import ChatBox from "../components/chat/ChatBox"
import ChatInput from "../components/chat/ChatInput"
import ChatHeader from "../components/chat/ChatHeader"

const ChatPage = () => {

const [messages,setMessages] = useState([])
const [loading,setLoading] = useState(false)

useEffect(()=>{
loadHistory()
},[])

const loadHistory = async () => {

try{

const res = await getChatHistory()

const history = res.data
.reverse()
.flatMap(chat =>[
{
role:"user",
content:chat.message
},
{
role:"ai",
content:chat.reply
}
])

setMessages(history)

}catch(err){

console.log("History error")

}

}

const handleSend = async(text)=>{

if(!text.trim()) return

const userMsg = {
role:"user",
content:text
}

setMessages(prev=>[...prev,userMsg])

setLoading(true)

try{

const res = await sendMessage(text)

const aiMsg = {
role:"ai",
content:res.data.reply
}

setMessages(prev=>[...prev,aiMsg])

}catch(err){

console.log("Chat error")

}

setLoading(false)

}

return(

<div className="flex h-screen bg-[#050510] text-white">

{/* SIDEBAR */}

<Sidebar/>

{/* CHAT AREA */}

<div className="flex flex-col flex-1">

<ChatHeader/>

<ChatBox
messages={messages}
loading={loading}
/>

<ChatInput
onSend={handleSend}
/>

</div>

</div>

)

}

export default ChatPage
