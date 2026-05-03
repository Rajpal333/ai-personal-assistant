export const formatTime = (date) => {

const d = new Date(date)

return d.toLocaleTimeString([], {
hour: "2-digit",
minute: "2-digit"
})

}

export const truncateText = (text, length = 30) => {

if (!text) return ""

return text.length > length
? text.substring(0, length) + "..."
: text

}

export const scrollToBottom = (ref) => {

if (!ref?.current) return

ref.current.scrollIntoView({
behavior: "smooth"
})

}