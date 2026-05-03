// import React from "react"
// import { motion } from "framer-motion"

// const Card = ({ children }) => {

// return (

// <motion.div

// whileHover={{ scale: 1.03 }}

// className="bg-[#0b0f19]
// border border-[#1c2030]
// rounded-xl
// p-6
// shadow-lg
// backdrop-blur-xl
// transition"

// >

// {children}

// </motion.div>

// )

// }

// export default Card




import React from "react"
import { motion } from "framer-motion"

const Card = ({children}) => {

return(

<motion.div

whileHover={{scale:1.03}}

className="
bg-[#0b0f19]
border border-[#1c2030]

rounded-xl
p-6

shadow-lg
transition
"

>

{children}

</motion.div>

)

}

export default Card