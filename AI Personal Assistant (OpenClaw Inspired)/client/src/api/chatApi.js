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



