// import React from "react"
// import { motion } from "framer-motion"

// const Modal = ({ isOpen, onClose, children }) => {

// if(!isOpen) return null

// return (

// <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

// <motion.div

// initial={{ scale:0.8, opacity:0 }}
// animate={{ scale:1, opacity:1 }}

// className="bg-[#0b0f19]
// border border-[#1c2030]
// rounded-xl
// p-6
// w-[400px]
// shadow-xl"

// >

// {children}

// <button

// onClick={onClose}

// className="mt-4 w-full bg-purple-600 hover:bg-purple-500 py-2 rounded-lg"

// >

// Close

// </button>

// </motion.div>

// </div>

// )

// }

// export default Modal






import React from "react"
import { motion } from "framer-motion"

const Modal = ({open,onClose,children}) => {

if(!open) return null

return(

<div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">

<motion.div

initial={{scale:0.8,opacity:0}}
animate={{scale:1,opacity:1}}

className="
bg-[#0b0f19]
border border-[#1c2030]

p-6
rounded-xl
w-96
"

>

{children}

<button

onClick={onClose}

className="mt-4 text-sm text-purple-400"

>

Close

</button>

</motion.div>

</div>

)

}

export default Modal