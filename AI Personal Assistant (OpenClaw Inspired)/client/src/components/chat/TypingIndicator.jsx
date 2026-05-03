// import React from "react"
// import { motion } from "framer-motion"

// const TypingIndicator = () => {

// return (

// <div className="flex items-center gap-3 px-2">

// {/* BOT AVATAR */}

// <div className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-600 text-white text-xs font-bold">
// AI
// </div>

// {/* TYPING BUBBLE */}

// <div className="flex items-center gap-2 bg-[#0b0f19] border border-[#1c2030] px-4 py-2 rounded-xl">

// <motion.span
// className="w-2 h-2 bg-purple-400 rounded-full"
// animate={{ y:[0,-6,0] }}
// transition={{ duration:0.6, repeat:Infinity }}
// />

// <motion.span
// className="w-2 h-2 bg-purple-400 rounded-full"
// animate={{ y:[0,-6,0] }}
// transition={{ duration:0.6, delay:0.2, repeat:Infinity }}
// />

// <motion.span
// className="w-2 h-2 bg-purple-400 rounded-full"
// animate={{ y:[0,-6,0] }}
// transition={{ duration:0.6, delay:0.4, repeat:Infinity }}
// />

// <span className="text-sm text-gray-400 ml-2">
// AI is typing...
// </span>

// </div>

// </div>

// )

// }

// export default TypingIndicator




import React from "react"
import { motion } from "framer-motion"

const TypingIndicator = () => {

return (

<div className="flex items-center gap-3">

{/* AVATAR */}

<div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold text-white">

AI

</div>

{/* BUBBLE */}

<div className="flex items-center gap-2 bg-[#0b0f19] border border-[#1c2030] px-4 py-2 rounded-xl">

<motion.span
className="w-2 h-2 bg-purple-400 rounded-full"
animate={{ y:[0,-6,0] }}
transition={{ duration:0.6, repeat:Infinity }}
/>

<motion.span
className="w-2 h-2 bg-purple-400 rounded-full"
animate={{ y:[0,-6,0] }}
transition={{ duration:0.6, delay:0.2, repeat:Infinity }}
/>

<motion.span
className="w-2 h-2 bg-purple-400 rounded-full"
animate={{ y:[0,-6,0] }}
transition={{ duration:0.6, delay:0.4, repeat:Infinity }}
/>

<span className="text-xs text-gray-400 ml-2">

Claw AI thinking...

</span>

</div>

</div>

)

}

export default TypingIndicator