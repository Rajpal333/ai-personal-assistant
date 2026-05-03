// import { createContext, useContext, useState } from "react"

// const ChatContext = createContext()

// export const ChatProvider = ({children})=>{

// const [chats,setChats] = useState([])
// const [activeChat,setActiveChat] = useState(null)

// const createChat = ()=>{

// const newChat = {
// id:Date.now(),
// title:"New Chat",
// messages:[]
// }

// setChats(prev=>[newChat,...prev])
// setActiveChat(newChat.id)

// }

// const deleteChat = (id)=>{

// setChats(prev=>prev.filter(chat=>chat.id !== id))

// }

// const renameChat = (id,title)=>{

// setChats(prev=>
// prev.map(chat=>
// chat.id === id ? {...chat,title} : chat
// )
// )

// }

// return(

// <ChatContext.Provider value={{
// chats,
// activeChat,
// setActiveChat,
// createChat,
// deleteChat,
// renameChat
// }}>

// {children}

// </ChatContext.Provider>

// )

// }

// export const useChat = ()=>useContext(ChatContext)


import React, { createContext, useContext, useState } from "react"

const ChatContext = createContext()

const ChatProvider = ({ children }) => {

const [chats, setChats] = useState([])
const [activeChat, setActiveChat] = useState(null)


// CREATE NEW CHAT
const createChat = () => {

const newChat = {
id: Date.now(),
title: "New Chat",
messages: []
}

setChats(prev => [newChat, ...prev])
setActiveChat(newChat.id)

}


// DELETE CHAT
const deleteChat = (id) => {

setChats(prev => prev.filter(chat => chat.id !== id))

if(activeChat === id){
setActiveChat(null)
}

}


// RENAME CHAT
const renameChat = (id, title) => {

setChats(prev =>
prev.map(chat =>
chat.id === id ? { ...chat, title } : chat
)
)

}


// ADD MESSAGE TO CHAT
const addMessage = (chatId, message) => {

setChats(prev =>
prev.map(chat =>
chat.id === chatId
? { ...chat, messages: [...chat.messages, message] }
: chat
)
)

}


// GET ACTIVE CHAT
const getActiveChat = () => {
return chats.find(chat => chat.id === activeChat)
}


return (

<ChatContext.Provider
value={{

chats,
activeChat,

setActiveChat,

createChat,
deleteChat,
renameChat,

addMessage,
getActiveChat

}}
>

{children}

</ChatContext.Provider>

)

}


const useChat = () => {

return useContext(ChatContext)

}

export { ChatProvider, useChat }