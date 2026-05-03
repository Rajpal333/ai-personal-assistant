// import React from "react"

// const Input = ({type="text",placeholder,value,onChange}) => {

// return(

// <input

// type={type}
// placeholder={placeholder}
// value={value}
// onChange={onChange}

// className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 outline-none transition"

// />

// )

// }

// export default Input




// import React from "react"

// const Input = ({ type="text", placeholder, value, onChange }) => {

// return (

// <input

// type={type}

// placeholder={placeholder}

// value={value}

// onChange={onChange}

// className="w-full px-4 py-3
// rounded-xl
// bg-[#0b0f19]
// border border-[#1c2030]
// text-white
// placeholder-gray-500
// focus:border-purple-500
// focus:ring-1 focus:ring-purple-500
// outline-none
// transition"

// />

// )

// }

// export default Input







import React from "react"

const Input = ({
type="text",
placeholder,
value,
onChange,
name
}) => {

return(

<input

type={type}
name={name}
placeholder={placeholder}
value={value}
onChange={onChange}

className="
w-full
p-3
rounded-xl

bg-[#0b0f19]
border border-[#1c2030]

focus:border-purple-500
focus:ring-1
focus:ring-purple-500

outline-none
transition

text-white
placeholder-gray-500
"

/>

)

}

export default Input