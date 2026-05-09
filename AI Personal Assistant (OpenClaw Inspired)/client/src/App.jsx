import React from "react"
import { Routes, Route } from "react-router-dom"

import GalaxyBackground from "./components/effects/GalaxyBackground"
import Navbar from "./components/layout/Navbar"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import VerifyOTP from "./pages/VerifyOTP"
import ForgotPassword from "./pages/ForgotPassword"
import ResetPassword from "./pages/ResetPassword"

import Dashboard from "./pages/Dashboard"
import ChatPage from "./pages/ChatPage"

const App = () => {

return (

<div className="relative min-h-screen bg-[#050510] text-white overflow-hidden">

{/* AI Galaxy Background */}
<GalaxyBackground/>

{/* Navbar */}
<Navbar/>

{/* Main Content */}
<div className="relative z-10">

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/verify-otp" element={<VerifyOTP/>}/>

<Route path="/forgot-password" element={<ForgotPassword/>}/>
<Route path="/reset-password" element={<ResetPassword/>}/>

<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/chat" element={<ChatPage/>}/>

</Routes>

</div>

</div>

)

}

export default App