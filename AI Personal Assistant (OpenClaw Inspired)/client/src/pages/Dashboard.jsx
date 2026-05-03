// import React from "react"
// import { useNavigate } from "react-router-dom"
// import { motion } from "framer-motion"

// import Navbar from "../components/layout/Navbar"
// import GalaxyBackground from "../components/effects/GalaxyBackground"

// import {
// Bot,
// MessageSquare,
// Mic,
// FileText,
// Zap,
// Activity,
// Clock,
// Brain
// } from "lucide-react"

// const Dashboard = () => {

// const navigate = useNavigate()

// const cards = [
// {
// title:"AI Chat",
// desc:"Talk with your AI assistant",
// icon:MessageSquare,
// color:"text-indigo-400",
// border:"hover:border-indigo-500",
// action:()=>navigate("/chat")
// },
// {
// title:"Voice Command",
// desc:"Control AI using voice",
// icon:Mic,
// color:"text-purple-400",
// border:"hover:border-purple-500"
// },
// {
// title:"AI Files",
// desc:"Generate documents & code",
// icon:FileText,
// color:"text-cyan-400",
// border:"hover:border-cyan-500"
// },
// {
// title:"Automation",
// desc:"Automate tasks instantly",
// icon:Zap,
// color:"text-pink-400",
// border:"hover:border-pink-500"
// }
// ]

// return (

// <div className="relative min-h-screen bg-[#050510] text-white overflow-hidden">

// <GalaxyBackground/>
// <Navbar/>

// <div className="relative z-10 pt-28 px-8 max-w-7xl mx-auto">

// {/* HEADER */}

// <motion.div
// initial={{opacity:0,y:20}}
// animate={{opacity:1,y:0}}
// transition={{duration:0.6}}
// className="mb-14"
// >

// <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">

// Claw AI Dashboard

// </h1>

// <p className="text-gray-400 mt-2">

// Your personal AI command center

// </p>

// </motion.div>

// {/* QUICK ACTIONS */}

// <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

// {cards.map((card,i)=>{

// const Icon = card.icon

// return(

// <motion.div
// key={i}
// whileHover={{scale:1.05}}
// whileTap={{scale:0.95}}
// onClick={card.action}
// className={`cursor-pointer bg-[#0b0f19] border border-[#1c2030] p-6 rounded-xl transition ${card.border}`}
// >

// <Icon className={`${card.color} mb-4`} size={26}/>

// <h3 className="font-semibold text-lg">

// {card.title}

// </h3>

// <p className="text-gray-400 text-sm">

// {card.desc}

// </p>

// </motion.div>

// )

// })}

// </div>

// {/* STATS */}

// <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">

// {[
// {title:"AI Status",value:"Online",icon:Activity,color:"text-green-400"},
// {title:"Model",value:"Claw-GPT",icon:Brain,color:"text-indigo-400"},
// {title:"Performance",value:"Fast",icon:Zap,color:"text-yellow-400"},
// {title:"Uptime",value:"99.9%",icon:Clock,color:"text-cyan-400"}
// ].map((stat,i)=>{

// const Icon = stat.icon

// return(

// <div
// key={i}
// className="bg-[#0b0f19] border border-[#1c2030] rounded-xl p-6"
// >

// <div className="flex items-center gap-2 mb-4">

// <Icon className={stat.color}/>

// <h3 className="font-semibold">

// {stat.title}

// </h3>

// </div>

// <p className={`${stat.color} text-lg`}>

// {stat.value}

// </p>

// </div>

// )

// })}

// </div>

// {/* RECENT ACTIVITY */}

// <motion.div
// initial={{opacity:0}}
// animate={{opacity:1}}
// transition={{delay:0.3}}
// className="bg-[#0b0f19] border border-[#1c2030] rounded-xl p-6"
// >

// <h3 className="font-semibold mb-4 flex items-center gap-2">

// <MessageSquare size={18}/>
// Recent Activity

// </h3>

// <ul className="text-gray-400 text-sm space-y-2">

// <li>• Chat started with AI assistant</li>
// <li>• Generated code snippet</li>
// <li>• Voice command executed</li>

// </ul>

// </motion.div>

// </div>

// </div>

// )

// }

// export default Dashboard







import React from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

import Navbar from "../components/layout/Navbar"
import GalaxyBackground from "../components/effects/GalaxyBackground"

import {
Bot,
MessageSquare,
Mic,
FileText,
Zap,
Activity,
Clock,
Brain,
Shield,
Database,
Cpu
} from "lucide-react"

const Dashboard = () => {

const navigate = useNavigate()

const cards = [

{
title:"AI Chat",
desc:"Talk with your AI assistant",
icon:MessageSquare,
color:"text-indigo-400",
border:"hover:border-indigo-500",
action:()=>navigate("/chat")
},

{
title:"Voice Command",
desc:"Control AI using voice",
icon:Mic,
color:"text-purple-400",
border:"hover:border-purple-500"
},

{
title:"AI Files",
desc:"Generate documents & code",
icon:FileText,
color:"text-cyan-400",
border:"hover:border-cyan-500"
},

{
title:"Automation",
desc:"Automate tasks instantly",
icon:Zap,
color:"text-pink-400",
border:"hover:border-pink-500"
}

]

return (

<div className="relative min-h-screen bg-[#050510] text-white overflow-hidden">

<GalaxyBackground/>
<Navbar/>

<div className="relative z-10 pt-28 px-8 max-w-7xl mx-auto">

{/* HEADER */}

<motion.div
initial={{opacity:0,y:20}}
animate={{opacity:1,y:0}}
transition={{duration:0.6}}
className="mb-14"
>

<h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
Claw AI Dashboard
</h1>

<p className="text-gray-400 mt-2">
Your personal AI command center powered by local AI models and automation tools
</p>

</motion.div>

{/* QUICK ACTIONS */}

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

{cards.map((card,i)=>{

const Icon = card.icon

return(

<motion.div
key={i}
whileHover={{scale:1.05}}
whileTap={{scale:0.95}}
onClick={card.action}
className={`cursor-pointer bg-[#0b0f19] border border-[#1c2030] p-6 rounded-xl transition ${card.border}`}
>

<Icon className={`${card.color} mb-4`} size={26}/>

<h3 className="font-semibold text-lg">
{card.title}
</h3>

<p className="text-gray-400 text-sm">
{card.desc}
</p>

</motion.div>

)

})}

</div>

{/* AI SYSTEM STATUS */}

<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">

{[
{title:"AI Status",value:"Online",icon:Activity,color:"text-green-400"},
{title:"Model",value:"Llama 3",icon:Brain,color:"text-indigo-400"},
{title:"Automation Engine",value:"Active",icon:Zap,color:"text-yellow-400"},
{title:"Uptime",value:"99.9%",icon:Clock,color:"text-cyan-400"}
].map((stat,i)=>{

const Icon = stat.icon

return(

<div
key={i}
className="bg-[#0b0f19] border border-[#1c2030] rounded-xl p-6"
>

<div className="flex items-center gap-2 mb-4">

<Icon className={stat.color}/>

<h3 className="font-semibold">
{stat.title}
</h3>

</div>

<p className={`${stat.color} text-lg`}>
{stat.value}
</p>

</div>

)

})}

</div>

{/* SECURITY LAYER */}

<div className="bg-[#0b0f19] border border-[#1c2030] rounded-xl p-8 mb-16">

<h2 className="text-xl font-semibold mb-4 flex items-center gap-2">

<Shield className="text-green-400"/>
AI Security Layer

</h2>

<p className="text-gray-400">

Claw AI uses multiple security layers to protect automation skills and system actions.
Every AI tool or automation command is validated before execution. Security checks help
prevent unauthorized actions, malicious commands or unsafe automation workflows.

Future updates include automated security scanning, threat detection and skill verification
systems inspired by modern AI agent security frameworks.

</p>

</div>

{/* AI ENGINE INFO */}

<div className="grid md:grid-cols-3 gap-6 mb-16">

<div className="bg-[#0b0f19] border border-[#1c2030] p-6 rounded-xl">

<Cpu className="text-indigo-400 mb-3"/>

<h3 className="font-semibold mb-2">
AI Processing Engine
</h3>

<p className="text-gray-400 text-sm">

Claw AI uses locally running large language models through an AI engine that
processes user commands and generates intelligent responses.

</p>

</div>

<div className="bg-[#0b0f19] border border-[#1c2030] p-6 rounded-xl">

<Database className="text-purple-400 mb-3"/>

<h3 className="font-semibold mb-2">
Memory System
</h3>

<p className="text-gray-400 text-sm">

Conversation history and context are stored securely to allow the AI assistant
to remember interactions and provide smarter responses.

</p>

</div>

<div className="bg-[#0b0f19] border border-[#1c2030] p-6 rounded-xl">

<Bot className="text-cyan-400 mb-3"/>

<h3 className="font-semibold mb-2">
AI Skill System
</h3>

<p className="text-gray-400 text-sm">

Skills extend the AI assistant's abilities — from opening applications
to automating workflows and controlling external tools.

</p>

</div>

</div>

{/* RECENT ACTIVITY */}

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:0.3}}
className="bg-[#0b0f19] border border-[#1c2030] rounded-xl p-6"
>

<h3 className="font-semibold mb-4 flex items-center gap-2">

<MessageSquare size={18}/>
Recent Activity

</h3>

<ul className="text-gray-400 text-sm space-y-2">

<li>• AI chat session started</li>
<li>• Automation command executed</li>
<li>• AI generated response using LLM</li>
<li>• System command processed successfully</li>

</ul>

</motion.div>

</div>

</div>

)

}

export default Dashboard