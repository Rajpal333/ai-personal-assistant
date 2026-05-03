// import { useEffect } from "react"




// import { useNavigate } from "react-router-dom"

// const useAuth = () => {

// const navigate = useNavigate()

// useEffect(()=>{

// const token = localStorage.getItem("token")

// if(!token){

// navigate("/login")

// }

// },[])

// }

// export default useAuth




import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import useAuthStore from "../context/AuthContext"

const useAuth = () => {

const navigate = useNavigate()

const { token } = useAuthStore()

useEffect(()=>{

if(!token){

navigate("/login")

}

},[token,navigate])

}

export default useAuth