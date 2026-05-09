import React from "react"
import { motion } from "framer-motion"

const GlowEffect = () => {

return (

<div className="fixed inset-0 -z-20 overflow-hidden">

<motion.div

animate={{
scale: [1, 1.2, 1],
opacity: [0.3, 0.5, 0.3]
}}

transition={{
duration: 8,
repeat: Infinity
}}

className="absolute top-32 left-10 w-[500px] h-[500px]
bg-purple-600
opacity-30
blur-[180px]
rounded-full"

/>

<motion.div

animate={{
scale: [1, 1.3, 1],
opacity: [0.3, 0.6, 0.3]
}}

transition={{
duration: 10,
repeat: Infinity
}}

className="absolute bottom-20 right-20 w-[500px] h-[500px]
bg-indigo-600
opacity-30
blur-[180px]
rounded-full"

/>

</div>

)

}

export default GlowEffect