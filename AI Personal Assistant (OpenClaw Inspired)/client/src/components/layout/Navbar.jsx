import React from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

import {
Bot,
LayoutDashboard,
MessageSquare
} from "lucide-react"

const Navbar = () => {

return(

<motion.nav

initial={{y:-80,opacity:0}}
animate={{y:0,opacity:1}}
transition={{duration:0.5}}

className="
fixed top-0 left-0
w-full
z-50

flex justify-between items-center

px-10 py-4

backdrop-blur-xl
bg-[#050510]/60

border-b border-purple-500/20
"

>

<Link
to="/"
className="
flex items-center gap-2

text-xl font-bold

bg-gradient-to-r
from-indigo-400
to-purple-500

bg-clip-text
text-transparent
"
>

<Bot size={26}/>
NeuroClaw AI

</Link>

<div className="flex items-center gap-8 text-sm font-medium">

<Link
to="/dashboard"
className="flex items-center gap-2 hover:text-purple-400 transition"
>

<LayoutDashboard size={18}/>
Dashboard

</Link>

<Link
to="/chat"
className="flex items-center gap-2 hover:text-purple-400 transition"
>

<MessageSquare size={18}/>
Chat

</Link>

<Link
to="/login"
className="hover:text-purple-400"
>

Login

</Link>

<Link
to="/register"
className="
px-4 py-2
rounded-lg

bg-gradient-to-r
from-indigo-600
to-purple-600

hover:scale-105
transition
"
>

Register

</Link>

</div>

</motion.nav>

)

}

export default Navbar