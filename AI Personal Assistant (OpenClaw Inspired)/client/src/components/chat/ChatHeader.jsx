// import { useChat } from "../../context/ChatContext"

// export default function ChatHeader(){

// const {chats,activeChat} = useChat()

// const chat = chats.find(c=>c.id === activeChat)

// return(

// <div className="p-4 border-b border-slate-700 bg-slate-900">

// <h2 className="text-lg font-semibold text-purple-400">

// {chat?.title || "AI Chat"}

// </h2>

// </div>

// )

// }






import React from "react"
import { useChat } from "../../context/ChatContext"

const ChatHeader = () => {

const {chats,activeChat} = useChat()

const chat = chats.find(c=>c.id === activeChat)

return (

<div className="p-4
border-b border-purple-500/20
bg-[#070714]
backdrop-blur-xl">

<h2 className="text-lg font-semibold
bg-gradient-to-r from-indigo-400 to-purple-500
bg-clip-text text-transparent">

{chat?.title || "Claw AI"}

</h2>

</div>

)

}

export default ChatHeader