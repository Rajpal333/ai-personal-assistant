// import React from "react"
// import { useNavigate } from "react-router-dom"

// import GalaxyBackground from "../components/effects/GalaxyBackground"
// import Navbar from "../components/layout/Navbar"

// const Home = () => {

// const navigate = useNavigate()

// return (

// <div className="relative min-h-screen bg-[#050510] text-white overflow-hidden">

// <GalaxyBackground/>

// <Navbar/>

// {/* HERO */}

// <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32">

// <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">

// Claw AI Assistant 

// </h1>

// <p className="text-gray-400 max-w-2xl text-lg mb-10">

// A powerful personal AI assistant that runs on your machine.
// Chat, automate tasks, open apps, search the web and control tools — just by messaging.

// </p>

// <div className="flex gap-6">

// <button
// onClick={()=>navigate("/login")}
// className="px-8 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition shadow-xl hover:scale-105"
// >

// Login

// </button>

// <button
// onClick={()=>navigate("/register")}
// className="px-8 py-3 bg-purple-600 rounded-xl hover:bg-purple-500 transition shadow-xl hover:scale-105"
// >

// Register

// </button>

// </div>

// </section>

// {/* FEATURES */}

// <section className="relative z-10 mt-40 grid grid-cols-1 md:grid-cols-3 gap-10 px-10">

// <div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-indigo-500 transition hover:scale-105">

// <h3 className="text-xl font-semibold mb-4">AI Chat</h3>

// <p className="text-gray-400">

// Talk with an intelligent AI assistant powered by advanced language models.

// </p>

// </div>

// <div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-purple-500 transition hover:scale-105">

// <h3 className="text-xl font-semibold mb-4">Automation</h3>

// <p className="text-gray-400">

// Open apps, search the web, create files and automate tasks instantly.

// </p>

// </div>

// <div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-cyan-500 transition hover:scale-105">

// <h3 className="text-xl font-semibold mb-4">Multi Platform</h3>

// <p className="text-gray-400">

// Use your assistant through Telegram, WhatsApp or other chat platforms.

// </p>

// </div>

// </section>

// {/* TESTIMONIAL */}

// <section className="relative z-10 mt-40 text-center px-6">

// <h2 className="text-3xl font-bold mb-10">

// What People Say

// </h2>

// <div className="max-w-3xl mx-auto bg-[#0b0f19] p-10 rounded-xl border border-[#1c2030]">

// <p className="text-gray-400 italic">

// "Claw feels like having Jarvis on your computer.
// It remembers everything and can automate real tasks."

// </p>

// <span className="block mt-6 text-indigo-400">

// — AI Developer

// </span>

// </div>

// </section>

// {/* CTA */}

// <section className="relative z-10 mt-40 text-center pb-20">

// <h2 className="text-4xl font-bold mb-6">

// Start your AI journey today

// </h2>

// <button
// onClick={()=>navigate("/register")}
// className="px-10 py-4 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition shadow-lg hover:scale-105"
// >

// Create Account

// </button>

// </section>

// </div>

// )

// }

// export default Home









import React from "react"
import { useNavigate } from "react-router-dom"

import GalaxyBackground from "../components/effects/GalaxyBackground"
import Navbar from "../components/layout/Navbar"

const Home = () => {

const navigate = useNavigate()

return (

<div className="relative min-h-screen bg-[#050510] text-white overflow-hidden">

<GalaxyBackground/>
<Navbar/>

{/* HERO */}

<section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32">

<h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">

NeuroClaw AI Assistant

</h1>

<p className="text-gray-400 max-w-3xl text-lg mb-10">

Claw is a next-generation personal AI assistant designed to run locally on your machine.
It combines powerful language models with automation tools so you can chat, execute commands,
open applications, search the web and automate tasks using natural language.

</p>

<div className="flex gap-6">

<button
onClick={()=>navigate("/login")}
className="px-8 py-3 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition shadow-xl hover:scale-105"
>
Login
</button>

<button
onClick={()=>navigate("/register")}
className="px-8 py-3 bg-purple-600 rounded-xl hover:bg-purple-500 transition shadow-xl hover:scale-105"
>
Register
</button>

</div>

</section>

{/* ABOUT PROJECT */}

<section className="relative z-10 mt-32 px-10 text-center">

<h2 className="text-4xl font-bold mb-6">
About The Project
</h2>

<p className="text-gray-400 max-w-4xl mx-auto">

Claw AI Assistant is a powerful AI-driven system built to demonstrate how modern
language models can integrate with real software systems. The assistant runs
locally using AI models and allows users to interact with their computer
through natural conversation. It can remember context, perform automation tasks,
connect to messaging platforms and execute commands directly from chat.

</p>

</section>

{/* FEATURES */}

<section className="relative z-10 mt-28 grid grid-cols-1 md:grid-cols-3 gap-10 px-10">

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-indigo-500 transition hover:scale-105">

<h3 className="text-xl font-semibold mb-4">AI Conversation</h3>

<p className="text-gray-400">

Talk with an intelligent AI assistant powered by local large language models.
It understands context and generates human-like responses.

</p>

</div>

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-purple-500 transition hover:scale-105">

<h3 className="text-xl font-semibold mb-4">Task Automation</h3>

<p className="text-gray-400">

Execute real tasks such as opening applications, searching the web,
creating files or controlling system tools directly through chat commands.

</p>

</div>

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030] hover:border-cyan-500 transition hover:scale-105">

<h3 className="text-xl font-semibold mb-4">Multi Platform Access</h3>

<p className="text-gray-400">

Interact with your assistant through web chat, Telegram bot or other
integrations enabling communication from multiple devices.

</p>

</div>

</section>

{/* HOW IT WORKS */}

<section className="relative z-10 mt-32 px-10 text-center">

<h2 className="text-4xl font-bold mb-10">
How Claw Works
</h2>

<div className="grid md:grid-cols-4 gap-8 text-gray-400">

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
<h4 className="font-semibold text-white mb-2">User Message</h4>
<p>User sends a message through the web interface.</p>
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
<h4 className="font-semibold text-white mb-2">Backend Processing</h4>
<p>Server analyzes the message and detects commands or AI queries.</p>
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
<h4 className="font-semibold text-white mb-2">AI Engine</h4>
<p>The request is sent to the AI model which generates the response.</p>
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
<h4 className="font-semibold text-white mb-2">Automation</h4>
<p>If needed, system tools or applications are triggered automatically.</p>
</div>

</div>

</section>

{/* TECHNOLOGY STACK */}

<section className="relative z-10 mt-32 px-10 text-center">

<h2 className="text-4xl font-bold mb-10">
Technology Stack
</h2>

<div className="grid md:grid-cols-4 gap-8 text-gray-400">

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
React
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
Node.js / Express
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
MongoDB
</div>

<div className="bg-[#0b0f19] p-6 rounded-xl border border-[#1c2030]">
Local AI Models
</div>

</div>

</section>

{/* USE CASES */}

<section className="relative z-10 mt-32 px-10 text-center">

<h2 className="text-4xl font-bold mb-10">
What You Can Do
</h2>

<div className="grid md:grid-cols-3 gap-10 text-gray-400">

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030]">
Open websites and applications using chat commands.
</div>

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030]">
Generate answers, explanations or code with AI assistance.
</div>

<div className="bg-[#0b0f19] p-8 rounded-xl border border-[#1c2030]">
Automate repetitive tasks and interact with tools easily.
</div>

</div>

</section>

{/* TESTIMONIAL */}

<section className="relative z-10 mt-40 text-center px-6">

<h2 className="text-3xl font-bold mb-10">
What People Say
</h2>

<div className="max-w-3xl mx-auto bg-[#0b0f19] p-10 rounded-xl border border-[#1c2030]">

<p className="text-gray-400 italic">

"Claw feels like having Jarvis on your computer.
It remembers conversations, executes commands and automates tasks effortlessly."

</p>

<span className="block mt-6 text-indigo-400">
— AI Developer
</span>

</div>

</section>

{/* CTA */}

<section className="relative z-10 mt-40 text-center pb-20">

<h2 className="text-4xl font-bold mb-6">
Start your AI journey today
</h2>

<button
onClick={()=>navigate("/register")}
className="px-10 py-4 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition shadow-lg hover:scale-105"
>
Create Account
</button>

</section>

</div>

)

}

export default Home