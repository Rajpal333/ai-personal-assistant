// import React from "react"

// const Footer = () => {

// return (

// <footer className="w-full
// border-t border-purple-500/20
// bg-[#050510]/70
// backdrop-blur-xl
// text-center
// py-6
// mt-20">

// <p className="text-gray-400 text-sm">

// © 2026
// <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent font-semibold mx-1">

// Claw AI Assistant

// </span>

// All rights reserved.

// </p>

// </footer>

// )

// }

// export default Footer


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