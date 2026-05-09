import React from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { motion } from "framer-motion"

import CodeBlock from "./CodeBlock"

import bot from "../../assets/icons/bot.svg"
import user from "../../assets/icons/user.svg"

const MessageBubble = ({ role, content }) => {

const isUser = role === "user"

return (

<motion.div

initial={{opacity:0,y:10}}
animate={{opacity:1,y:0}}
transition={{duration:0.25}}

className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}

>

{/* AVATAR */}

<img
src={isUser ? user : bot}
alt="avatar"
className="w-8 h-8"
/>

{/* MESSAGE */}

<div
className={`

max-w-2xl
p-4
rounded-xl
text-sm
leading-relaxed
shadow-lg

${isUser
? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
: "bg-[#0b0f19] border border-[#1c2030] text-gray-200"
}

`}
>

<ReactMarkdown

remarkPlugins={[remarkGfm]}

components={{

code({inline,className,children}){

const match = /language-(\w+)/.exec(className || "")

return !inline && match ? (

<CodeBlock
language={match[1]}
code={String(children).replace(/\n$/,"")}
/>

) : (

<code className="bg-black/40 px-1 py-0.5 rounded">
{children}
</code>

)

}

}}

>

{content}

</ReactMarkdown>

</div>

</motion.div>

)

}

export default MessageBubble