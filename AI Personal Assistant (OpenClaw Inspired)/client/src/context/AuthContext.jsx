// import { create } from "zustand"

// const useAuthStore = create((set)=>({

// user:null,
// token:null,

// login:(token,user)=>{

// localStorage.setItem("token",token)

// set({
// token,
// user
// })

// },

// logout:()=>{

// localStorage.removeItem("token")

// set({
// token:null,
// user:null
// })

// }

// }))

// export default useAuthStore



import React from "react"
import { create } from "zustand"

const useAuthStore = create((set)=>({

user:null,
token:localStorage.getItem("token") || null,
isAuthenticated:false,


login:(token,user)=>{

localStorage.setItem("token",token)

set({
token,
user,
isAuthenticated:true
})

},


logout:()=>{

localStorage.removeItem("token")

set({
token:null,
user:null,
isAuthenticated:false
})

},


setUser:(user)=>{

set({user})

}

}))

export default useAuthStore