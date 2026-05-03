export const detectCodeBlock = (text) => {

const regex = /```(\w+)?\n([\s\S]*?)```/g

const matches = []

let match

while ((match = regex.exec(text)) !== null) {

matches.push({
language: match[1] || "text",
code: match[2]
})

}

return matches

}

export const stripMarkdown = (text) => {

return text
.replace(/[#_*`]/g, "")
.replace(/\[(.*?)\]\(.*?\)/g, "$1")

}