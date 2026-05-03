// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )



// import { StrictMode } from "react"
// import { createRoot } from "react-dom/client"
// import { BrowserRouter } from "react-router-dom"

// import "./index.css"
// import App from "./App.jsx"

// createRoot(document.getElementById("root")).render(

// <StrictMode>

// <BrowserRouter>

// <App />

// </BrowserRouter>

// </StrictMode>

// )


// import { StrictMode } from "react"
// import { createRoot } from "react-dom/client"
// import { BrowserRouter } from "react-router-dom"
// import { Toaster } from "react-hot-toast"

// import "./index.css"
// import App from "./App.jsx"
// import { ChatProvider } from "./context/ChatContext.jsx"

// createRoot(document.getElementById("root")).render(

// <StrictMode>

// <BrowserRouter>
// <ChatProvider>

// <App/>

// </ChatProvider>
// <Toaster
// position="top-right"
// toastOptions={{
// style:{
// background:"#0f0f1a",
// color:"#fff",
// border:"1px solid #7c3aed"
// }
// }}
// />

// </BrowserRouter>

// </StrictMode>

// )




import React from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "react-hot-toast"

import "./index.css"
import App from "./App"

import { ChatProvider } from "./context/ChatContext"
// import { AuthProvider } from "./context/AuthContext"

const root = createRoot(document.getElementById("root"))

root.render(

<React.StrictMode>

<BrowserRouter>

{/* <AuthProvider> */}

<ChatProvider>

<App/>

</ChatProvider>

{/* </AuthProvider> */}

<Toaster
position="top-right"
toastOptions={{
style:{
background:"#0f0f1a",
color:"#fff",
border:"1px solid #7c3aed",
padding:"12px 16px",
borderRadius:"10px"
}
}}
/>

</BrowserRouter>

</React.StrictMode>

)