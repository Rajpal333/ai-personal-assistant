import React, { useState } from "react"
import { Copy, Check } from "lucide-react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism"

const CodeBlock = ({ language, code }) => {

const [copied,setCopied] = useState(false)

const handleCopy = () => {

navigator.clipboard.writeText(code)

setCopied(true)

setTimeout(()=>setCopied(false),2000)

}

return (

<div className="relative group rounded-xl overflow-hidden border border-[#1c2030]">

{/* COPY BUTTON */}

<button
onClick={handleCopy}
className="absolute top-2 right-2
bg-black/40
hover:bg-black/60
p-1.5
rounded
opacity-0
group-hover:opacity-100
transition"
>

{copied ? <Check size={16}/> : <Copy size={16}/>}

</button>

<SyntaxHighlighter
style={oneDark}
language={language}
PreTag="div"
customStyle={{
margin:0,
padding:"16px",
background:"#020617"
}}
>

{code}

</SyntaxHighlighter>

</div>

)

}

export default CodeBlock