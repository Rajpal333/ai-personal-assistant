import React from "react"
import { motion } from "framer-motion"

const Footer = () => {

return (

<motion.footer

initial={{ opacity:0 }}
animate={{ opacity:1 }}

className="
w-full
border-t border-[#1c2030]
bg-[#050510]/70
backdrop-blur-xl
text-center
py-6
mt-20
"

>

<p className="text-gray-400 text-sm">

© 2026

<span className="mx-1 ai-gradient font-semibold">

Claw AI Assistant

</span>

All rights reserved.

</p>

</motion.footer>

)

}

export default Footer