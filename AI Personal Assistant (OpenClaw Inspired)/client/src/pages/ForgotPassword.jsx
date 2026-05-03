import React,{useState} from "react"
import { forgotPassword, resetPassword } from "../api/authApi"
import toast from "react-hot-toast"

const ForgotPassword = () => {

const [email,setEmail] = useState("")
const [otp,setOtp] = useState("")
const [password,setPassword] = useState("")

const sendOtp = async ()=>{

try{

const res = await forgotPassword(email)

toast.success(res.data.message)

}catch(err){

toast.error(err.response?.data?.error || "Error")

}

}


const changePassword = async ()=>{

try{

const res = await resetPassword(email,otp,password)

toast.success(res.data.message)

}catch(err){

toast.error(err.response?.data?.error || "Error")

}

}



return(

<div className="min-h-screen flex items-center justify-center bg-[#050510] text-white">

<div className="bg-slate-900 p-8 rounded-xl w-96 border border-slate-700">

<h2 className="text-2xl text-center mb-6">

Forgot Password

</h2>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
/>

<button
onClick={sendOtp}
className="w-full bg-indigo-600 p-3 rounded-lg mb-6"
>

Send OTP

</button>


<input
placeholder="OTP"
onChange={(e)=>setOtp(e.target.value)}
className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
/>


<input
placeholder="New Password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
className="w-full p-3 mb-4 rounded-lg bg-slate-800 border border-slate-700"
/>

<button
onClick={changePassword}
className="w-full bg-purple-600 p-3 rounded-lg"
>

Reset Password

</button>

</div>

</div>

)

}

export default ForgotPassword