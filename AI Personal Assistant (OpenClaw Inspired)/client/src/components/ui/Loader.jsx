// import React from "react"
// import { motion } from "framer-motion"

// const Loader = () => {

// return (

// <div className="flex items-center justify-center py-10">

// <motion.div

// animate={{ rotate: 360 }}

// transition={{ repeat: Infinity, duration: 1, ease: "linear" }}

// className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full"

// />

// </div>

// )

// }

// export default Loader






import React from "react"
import { motion } from "framer-motion"

const Loader = () => {

return(

<div className="flex items-center justify-center py-6">

<motion.div

animate={{rotate:360}}

transition={{
repeat:Infinity,
duration:1,
ease:"linear"
}}

className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full"

/>

</div>

)

}

export default Loader