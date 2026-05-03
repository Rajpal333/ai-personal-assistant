import axios from "axios"

const api = axios.create({

baseURL:"http://localhost:5000/api",

timeout:10000

})

api.interceptors.request.use((config)=>{

const token = localStorage.getItem("token")

if(token){

config.headers.Authorization = `Bearer ${token}`

}

return config

})

export default api




// import axios from "axios"
// import { API_URL } from "../utils/constants"

// const api = axios.create({

// baseURL: API_URL,

// timeout: 15000,

// headers:{
// "Content-Type":"application/json"
// }

// })

// /* REQUEST INTERCEPTOR */

// api.interceptors.request.use(

// (config)=>{

// const token = localStorage.getItem("token")

// if(token){

// config.headers.Authorization = `Bearer ${token}`

// }

// return config

// },

// (error)=>Promise.reject(error)

// )

// /* RESPONSE INTERCEPTOR */

// api.interceptors.response.use(

// (response)=>response,

// (error)=>{

// if(error.response?.status === 401){

// localStorage.removeItem("token")
// window.location.href="/login"

// }

// return Promise.reject(error)

// }

// )

// export default api





// import axios from "axios"
// import { API_URL } from "../utils/constants"

// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 15000,
//   headers: {
//     "Content-Type": "application/json"
//   }
// })

// /* REQUEST INTERCEPTOR */

// api.interceptors.request.use(
//   (config) => {

//     const token = localStorage.getItem("token")

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }

//     return config
//   },
//   (error) => Promise.reject(error)
// )

// /* RESPONSE INTERCEPTOR */

// api.interceptors.response.use(
//   (response) => response,

//   (error) => {

//     if (error.response?.status === 401) {

//       console.log("Token expired → redirect login")

//       localStorage.removeItem("token")

//       window.location.href = "/login"
//     }

//     return Promise.reject(error)
//   }
// )

// export default api




// import axios from "axios"
// import { API_URL } from "../utils/constants"

// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 20000,
//   headers: {
//     "Content-Type": "application/json"
//   }
// })

// api.interceptors.request.use(
//   (config) => {

//     const token = localStorage.getItem("token")

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }

//     return config
//   },
//   (error) => Promise.reject(error)
// )

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {

//     if (error.response?.status === 401) {
//       localStorage.removeItem("token")
//       window.location.href = "/login"
//     }

//     return Promise.reject(error)
//   }
// )

// export default api