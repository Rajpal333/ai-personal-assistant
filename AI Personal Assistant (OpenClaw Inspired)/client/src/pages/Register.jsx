import React,{useState} from "react"
import { Link,useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

import Input from "../components/ui/Input"
import Button from "../components/ui/Button"

import { registerUser } from "../api/authApi"

const Register = () => {

const navigate = useNavigate()

const [form,setForm] = useState({

name:"",
email:"",
password:"",
age:"",
gender:"",
mobile:""

})

const [loading,setLoading] = useState(false)

const handleChange = (e)=>{

setForm({...form,[e.target.name]:e.target.value})

}

const handleSubmit = async(e)=>{

e.preventDefault()

setLoading(true)

try{

await registerUser(form)

toast.success("Registration successful. OTP sent.")

navigate("/verify-otp",{
state:{
email:form.email,
mode:"register"
}
})

}catch{

toast.error("Registration failed")

}

setLoading(false)

}

return(

<div className="flex items-center justify-center min-h-screen">

<div className="w-96 p-8 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">

<h2 className="text-3xl font-bold mb-6 text-center text-purple-400">

Create Account

</h2>

<form onSubmit={handleSubmit} className="flex flex-col gap-4">

<Input name="name" placeholder="Name" onChange={handleChange}/>
<Input name="email" placeholder="Email" onChange={handleChange}/>
<Input name="password" type="password" placeholder="Password" onChange={handleChange}/>
<Input name="age" placeholder="Age" onChange={handleChange}/>
<Input name="gender" placeholder="Gender" onChange={handleChange}/>
<Input name="mobile" placeholder="Mobile" onChange={handleChange}/>

<Button
text="Register"
loading={loading}
type="submit"
/>

</form>

<p className="text-center text-gray-400 mt-4 text-sm">

Already registered?

<Link to="/login" className="text-purple-400 ml-2">

Login

</Link>

</p>

</div>

</div>

)

}

export default Register

