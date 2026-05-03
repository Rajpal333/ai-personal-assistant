// import React, { useState } from "react"
// import { Plus, MessageCircle, Trash, Search } from "lucide-react"
// import { motion } from "framer-motion"
// import { useChat } from "../../context/ChatContext"

// const Sidebar = () => {

// const {
// chats,
// activeChat,
// setActiveChat,
// createChat,
// deleteChat
// } = useChat()

// const [search,setSearch] = useState("")

// const filteredChats = chats.filter(chat =>
// chat.title.toLowerCase().includes(search.toLowerCase())
// )

// return (

// <div className="w-64 h-screen bg-[#020617] border-r border-[#1c2030] flex flex-col">

// {/* NEW CHAT */}

// <div className="p-4">

// <motion.button

// whileTap={{scale:0.9}}

// onClick={createChat}

// className="flex items-center justify-center gap-2 w-full bg-purple-600 hover:bg-purple-500 p-3 rounded-lg text-sm font-medium"

// >

// <Plus size={16}/>

// New Chat

// </motion.button>

// </div>

// {/* SEARCH */}

// <div className="px-4 pb-3">

// <div className="flex items-center gap-2 bg-[#0b0f19] border border-[#1c2030] rounded-lg px-3 py-2">

// <Search size={14} className="text-gray-400"/>

// <input

// value={search}

// onChange={(e)=>setSearch(e.target.value)}

// placeholder="Search chats..."

// className="flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-500"

// />

// </div>

// </div>

// {/* CHAT LIST */}

// <div className="flex-1 overflow-y-auto px-3">

// {filteredChats.map(chat => (

// <motion.div

// key={chat.id}

// whileHover={{scale:1.02}}

// onClick={()=>setActiveChat(chat.id)}

// className={`flex items-center justify-between p-2 rounded-lg cursor-pointer mb-1
// ${activeChat === chat.id ? "bg-[#0b0f19]" : "hover:bg-[#0b0f19]"}
// `}

// >

// <div className="flex items-center gap-2 text-sm text-gray-300">

// <MessageCircle size={14}/>

// {chat.title}

// </div>

// <Trash

// size={14}

// onClick={(e)=>{
// e.stopPropagation()
// deleteChat(chat.id)
// }}

// className="text-red-400 hover:text-red-500"

// />

// </motion.div>

// ))}

// </div>

// </div>

// )

// }

// export default Sidebar



// import React, { useState } from "react"
// import { Plus, MessageCircle, Trash, Search } from "lucide-react"
// import { motion } from "framer-motion"
// import { useChat } from "../../context/ChatContext"

// const Sidebar = () => {

// const {
// chats,
// activeChat,
// setActiveChat,
// createChat,
// deleteChat
// } = useChat()

// const [search,setSearch] = useState("")

// const filteredChats = chats.filter(chat =>
// chat.title.toLowerCase().includes(search.toLowerCase())
// )

// return (

// <div className="w-64 h-screen flex flex-col bg-[#020617] border-r border-[#1c2030]">

// {/* NEW CHAT */}

// <div className="p-4">

// <motion.button

// whileTap={{scale:0.9}}

// onClick={createChat}

// className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 p-3 rounded-lg text-sm font-medium shadow-lg"

// >

// <Plus size={16}/>

// New Chat

// </motion.button>

// </div>


// {/* SEARCH */}

// <div className="px-4 pb-3">

// <div className="flex items-center gap-2 bg-[#0b0f19] border border-[#1c2030] rounded-lg px-3 py-2">

// <Search size={14} className="text-gray-400"/>

// <input

// value={search}

// onChange={(e)=>setSearch(e.target.value)}

// placeholder="Search chats..."

// className="flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-500"

// />

// </div>

// </div>


// {/* CHAT LIST */}

// <div className="flex-1 overflow-y-auto px-3">

// {filteredChats.map(chat => (

// <motion.div

// key={chat.id}

// whileHover={{scale:1.02}}

// whileTap={{scale:0.97}}

// onClick={()=>setActiveChat(chat.id)}

// className={`flex items-center justify-between p-2 rounded-lg cursor-pointer mb-1 transition
// ${activeChat === chat.id
// ? "bg-[#0b0f19] border border-purple-600"
// : "hover:bg-[#0b0f19]"
// }
// `}

// >

// <div className="flex items-center gap-2 text-sm text-gray-300">

// <MessageCircle size={14}/>

// {chat.title}

// </div>


// <Trash

// size={14}

// onClick={(e)=>{

// e.stopPropagation()

// deleteChat(chat.id)

// }}

// className="text-red-400 hover:text-red-500 transition"

// />

// </motion.div>

// ))}

// </div>

// </div>

// )

// }

// export default Sidebar



import React, { useState } from "react"
import { Plus, MessageCircle, Trash, Search } from "lucide-react"
import { motion } from "framer-motion"
import { useChat } from "../../context/ChatContext"

const Sidebar = () => {

const {
chats,
activeChat,
setActiveChat,
createChat,
deleteChat
} = useChat()

const [search,setSearch] = useState("")

const filteredChats = chats.filter(chat =>
chat.title.toLowerCase().includes(search.toLowerCase())
)

return (

<div className="
w-64
h-screen
flex flex-col
bg-[#020617]
border-r border-[#1c2030]
">

{/* HEADER */}

<div className="p-4">

<motion.button

whileTap={{ scale:0.92 }}

onClick={createChat}

className="
flex items-center justify-center gap-2
w-full
bg-gradient-to-r from-indigo-600 to-purple-600
hover:opacity-90
p-3
rounded-lg
text-sm
font-medium
shadow-lg
"

>

<Plus size={16}/>

New Chat

</motion.button>

</div>


{/* SEARCH */}

<div className="px-4 pb-3">

<div className="
flex items-center gap-2
bg-[#0b0f19]
border border-[#1c2030]
rounded-lg
px-3 py-2
">

<Search size={14} className="text-gray-400"/>

<input

value={search}

onChange={(e)=>setSearch(e.target.value)}

placeholder="Search chats..."

className="
flex-1
bg-transparent
outline-none
text-sm
text-white
placeholder-gray-500
"

/>

</div>

</div>


{/* CHAT LIST */}

<div className="flex-1 overflow-y-auto px-3">

{filteredChats.map(chat => (

<motion.div

key={chat.id}

whileHover={{ scale:1.02 }}

whileTap={{ scale:0.96 }}

onClick={()=>setActiveChat(chat.id)}

className={`
flex items-center justify-between
p-2
rounded-lg
cursor-pointer
mb-1
transition

${activeChat === chat.id
? "bg-[#0b0f19] border border-purple-600"
: "hover:bg-[#0b0f19]"
}
`}

>

<div className="flex items-center gap-2 text-sm text-gray-300">

<MessageCircle size={14}/>

{chat.title}

</div>


<Trash

size={14}

onClick={(e)=>{

e.stopPropagation()
deleteChat(chat.id)

}}

className="text-red-400 hover:text-red-500 transition"

/>

</motion.div>

))}

</div>

</div>

)

}

export default Sidebar