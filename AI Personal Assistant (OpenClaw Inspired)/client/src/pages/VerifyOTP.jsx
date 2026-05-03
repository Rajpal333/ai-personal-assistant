import React,{useState} from "react"
import { useLocation,useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

import Input from "../components/ui/Input"
import Button from "../components/ui/Button"

import { verifyRegisterOtp,verifyLoginOtp } from "../api/authApi"

const VerifyOTP = () => {

const location = useLocation()
const navigate = useNavigate()

const email = location.state?.email
const mode = location.state?.mode

const [otp,setOtp] = useState("")
const [loading,setLoading] = useState(false)

const handleVerify = async()=>{

setLoading(true)

try{

if(mode==="register"){

await verifyRegisterOtp({email,otp})

toast.success("Account created successfully")

navigate("/login")

}

if(mode==="login"){

const res = await verifyLoginOtp({email,otp})

localStorage.setItem("token",res.data.token)

toast.success("Login successful")

navigate("/dashboard")

}

}catch{

toast.error("Invalid OTP")

}

setLoading(false)

}

return(

<div className="flex items-center justify-center min-h-screen">

<div className="w-96 p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">

<h2 className="text-2xl font-bold mb-6 text-center text-purple-400">

Verify OTP

</h2>

<Input
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
/>

<div className="mt-4">

<Button
text="Verify OTP"
loading={loading}
onClick={handleVerify}
/>

</div>

</div>

</div>

)

}

export default VerifyOTP

