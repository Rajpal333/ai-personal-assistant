// import React, { useEffect, useRef } from "react"
// import MessageBubble from "./MessageBubble"
// import TypingIndicator from "./TypingIndicator"

// const ChatBox = ({messages,loading}) => {

// const bottomRef = useRef()

// useEffect(()=>{

// bottomRef.current?.scrollIntoView({behavior:"smooth"})

// },[messages])

// return (

// <div className="flex-1 overflow-y-auto
// p-8
// space-y-6
// scrollbar-thin
// scrollbar-thumb-purple-600">

// {messages.map((msg,i)=>(

// <MessageBubble
// key={i}
// role={msg.role}
// content={msg.content}
// />

// ))}

// {loading && <TypingIndicator/>}

// <div ref={bottomRef}/>

// </div>

// )

// }

// export default ChatBox






// import React, { useEffect, useRef } from "react"
// import MessageBubble from "./MessageBubble"
// import TypingIndicator from "./TypingIndicator"

// const ChatBox = ({ messages, loading }) => {

// const bottomRef = useRef()

// useEffect(() => {

// bottomRef.current?.scrollIntoView({
// behavior: "smooth"
// })

// }, [messages, loading])

// return (

// <div className="flex-1 overflow-y-auto p-6 space-y-6">

// {messages.map((msg, i) => (

// <MessageBubble
// key={i}
// role={msg.role}
// content={msg.content}
// />

// ))}

// {loading && <TypingIndicator />}

// <div ref={bottomRef}></div>

// </div>

// )

// }

// export default ChatBox






import React, { useEffect, useRef } from "react"

import MessageBubble from "./MessageBubble"
import TypingIndicator from "./TypingIndicator"

const ChatBox = ({ messages, loading }) => {

const bottomRef = useRef(null)

useEffect(()=>{

bottomRef.current?.scrollIntoView({
behavior:"smooth"
})

},[messages,loading])

return (

<div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-purple-600">

{messages.map((msg,index)=>(

<MessageBubble
key={index}
role={msg.role}
content={msg.content}
/>

))}

{loading && <TypingIndicator/>}

<div ref={bottomRef}/>

</div>

)

}

export default ChatBox