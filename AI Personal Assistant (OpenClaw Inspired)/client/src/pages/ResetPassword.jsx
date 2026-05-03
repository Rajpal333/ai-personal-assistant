import React,{useState} from "react"
import { useLocation,useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

import Input from "../components/ui/Input"
import Button from "../components/ui/Button"

import { resetPassword } from "../api/authApi"

const ResetPassword = () => {

const {state} = useLocation()

const navigate = useNavigate()

const [otp,setOtp] = useState("")
const [password,setPassword] = useState("")

const handleReset = async(e)=>{

e.preventDefault()

try{

await resetPassword({
email:state.email,
otp,
newPassword:password
})

toast.success("Password reset success")

navigate("/login")

}catch{

toast.error("Invalid OTP")

}

}

return(

<div className="flex items-center justify-center min-h-screen">

<div className="w-96 p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">

<h2 className="text-2xl font-bold mb-6 text-center text-purple-400">

Reset Password

</h2>

<form onSubmit={handleReset} className="flex flex-col gap-4">

<Input
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
/>

<Input
type="password"
placeholder="New Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<Button text="Reset Password"/>

</form>

</div>

</div>

)

}

export default ResetPassword