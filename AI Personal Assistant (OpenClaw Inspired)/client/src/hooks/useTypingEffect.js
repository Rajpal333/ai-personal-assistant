import { useState, useEffect } from "react"

const useTypingEffect = (text, speed = 20) => {

const [displayText, setDisplayText] = useState("")

useEffect(() => {

let index = 0

setDisplayText("")

const interval = setInterval(() => {

setDisplayText(prev => prev + text.charAt(index))

index++

if (index >= text.length) {

clearInterval(interval)

}

}, speed)

return () => clearInterval(interval)

}, [text, speed])

return displayText

}

export default useTypingEffect