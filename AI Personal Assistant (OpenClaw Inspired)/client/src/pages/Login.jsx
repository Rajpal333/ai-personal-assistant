import React,{useState} from "react"
import { Link,useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

import Input from "../components/ui/Input"
import Button from "../components/ui/Button"

import { loginUser } from "../api/authApi"

const Login = () => {

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [loading,setLoading] = useState(false)

const handleLogin = async(e)=>{

e.preventDefault()

setLoading(true)

try{

await loginUser({email,password})

toast.success("OTP sent to your email")

navigate("/verify-otp",{
state:{
email,
mode:"login"
}
})

}catch{

toast.error("Invalid credentials")

}

setLoading(false)

}

return(

<div className="flex items-center justify-center min-h-screen">

<div className="w-96 p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">

<h2 className="text-3xl font-bold mb-6 text-center text-purple-400">

Login

</h2>

<form onSubmit={handleLogin} className="flex flex-col gap-4">

<Input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<Input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<Button
text="Login"
loading={loading}
type="submit"
/>

</form>

<div className="flex justify-between text-sm mt-4 text-gray-400">

<Link to="/forgot-password" className="hover:text-purple-400">

Forgot Password?

</Link>

<Link to="/register" className="hover:text-purple-400">

New User? Register

</Link>

</div>

</div>

</div>

)

}

export default Login




