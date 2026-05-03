// import React from "react"
// import { motion } from "framer-motion"

// const Button = ({ text, loading, type = "button", onClick }) => {

// return (

// <motion.button

// whileTap={{ scale: 0.9 }}
// whileHover={{ scale: 1.05 }}

// type={type}

// onClick={onClick}

// disabled={loading}

// className="w-full py-3 rounded-xl
// bg-gradient-to-r from-purple-600 to-indigo-600
// hover:from-purple-700 hover:to-indigo-700
// transition-all duration-300
// font-semibold
// flex items-center justify-center gap-2
// shadow-lg shadow-purple-900/30
// disabled:opacity-60
// active:scale-95"

// >

// {loading ? "Processing..." : text}

// </motion.button>

// )

// }

// export default Button





import React from "react"
import { motion } from "framer-motion"

const Button = ({
text,
loading=false,
type="button",
onClick
}) => {

return(

<motion.button

whileHover={{scale:1.05}}
whileTap={{scale:0.92}}

type={type}
onClick={onClick}
disabled={loading}

className="
w-full
py-3
rounded-xl
font-semibold
flex items-center justify-center gap-2

bg-gradient-to-r
from-indigo-600
to-purple-600

hover:from-indigo-500
hover:to-purple-500

shadow-lg
shadow-purple-900/30

transition-all
duration-300

disabled:opacity-60
"

>

{loading ? "Processing..." : text}

</motion.button>

)

}

export default Button