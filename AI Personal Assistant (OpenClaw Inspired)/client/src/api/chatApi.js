////////////yaga se sahi hr kabhi 

// import api from "./axios"

// // NORMAL MESSAGE
// export const sendMessage = async(message)=>{

// return await api.post("/chat",{message})

// }

// // CHAT HISTORY
// export const getChatHistory = async()=>{

// return await api.get("/chat/history")

// }

// // STREAM MESSAGE
// export const streamMessage = async(message,onChunk)=>{

// const res = await fetch("http://localhost:5000/api/chat/stream",{

// method:"POST",

// headers:{
// "Content-Type":"application/json",
// Authorization:`Bearer ${localStorage.getItem("token")}`
// },

// body:JSON.stringify({message})

// })

// const reader = res.body.getReader()
// const decoder = new TextDecoder()

// let done = false

// while(!done){

// const {value,done:doneReading} = await reader.read()

// done = doneReading

// const chunk = decoder.decode(value)

// onChunk(chunk)

// }

// }

/// ye replce code ye uepr vale ka 




import api from "./axios"
import { API_URL } from "../utils/constants"

/* SEND MESSAGE */

export const sendMessage = async(message)=>{

return api.post("/chat",{message})

}

/* CHAT HISTORY */

export const getChatHistory = async()=>{

return api.get("/chat/history")

}

/* STREAM MESSAGE */

export const streamMessage = async(message,onChunk)=>{

const res = await fetch(`${API_URL}/chat/stream`,{

method:"POST",

headers:{

"Content-Type":"application/json",

Authorization:`Bearer ${localStorage.getItem("token")}`

},

body:JSON.stringify({message})

})

const reader = res.body.getReader()

const decoder = new TextDecoder()

let done = false

while(!done){

const {value,done:doneReading} = await reader.read()

done = doneReading

const chunk = decoder.decode(value)

onChunk(chunk)

}

}





// import api from "./axios"
// import { API_URL } from "../utils/constants"

// /* SEND MESSAGE */

// export const sendMessage = async (message) => {

//   const res = await api.post("/chat", { message })

//   return res.data
// }

// /* CHAT HISTORY */

// export const getChatHistory = async () => {

//   const res = await api.get("/chat/history")

//   return res.data
// }

// /* STREAM MESSAGE */

// export const streamMessage = async (message, onChunk) => {

//   const res = await fetch(`${API_URL}/chat/stream`, {

//     method: "POST",

//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${localStorage.getItem("token")}`
//     },

//     body: JSON.stringify({ message })

//   })

//   if (!res.body) return

//   const reader = res.body.getReader()

//   const decoder = new TextDecoder()

//   let done = false

//   while (!done) {

//     const { value, done: doneReading } = await reader.read()

//     done = doneReading

//     if (value) {

//       const chunk = decoder.decode(value)

//       onChunk(chunk)
//     }
//   }
// }



// // export const streamMessage = async(message,onChunk)=>{

// // const res = await fetch(`${API_URL}/chat/stream`,{

// // method:"POST",

// // headers:{
// // "Content-Type":"application/json",
// // Authorization:`Bearer ${localStorage.getItem("token")}`
// // },

// // body:JSON.stringify({message})

// // })

// // const reader = res.body.getReader()
// // const decoder = new TextDecoder()

// // let done = false

// // while(!done){

// // const {value,done:doneReading} = await reader.read()

// // done = doneReading

// // const chunk = value ? decoder.decode(value) : ""

// // if(chunk) onChunk(chunk)

// // }

// // }





// import api from "./axios"
// import { API_URL } from "../utils/constants"

// /* SEND MESSAGE */

// export const sendMessage = async (message) => {

//   const res = await api.post("/chat", { message })

//   return res.data
// }

// /* CHAT HISTORY */

// export const getChatHistory = async () => {

//   const res = await api.get("/chat/history")

//   return res.data
// }

// /* STREAM MESSAGE */

// export const streamMessage = async (message, onChunk) => {

//   const res = await fetch(`${API_URL}/chat/stream`, {

//     method: "POST",

//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${localStorage.getItem("token")}`
//     },

//     body: JSON.stringify({ message })

//   })

//   if (!res.body) return

//   const reader = res.body.getReader()
//   const decoder = new TextDecoder()

//   let done = false

//   while (!done) {

//     const { value, done: doneReading } = await reader.read()

//     done = doneReading

//     if (value) {

//       const chunk = decoder.decode(value)

//       onChunk(chunk)
//     }
//   }
// }