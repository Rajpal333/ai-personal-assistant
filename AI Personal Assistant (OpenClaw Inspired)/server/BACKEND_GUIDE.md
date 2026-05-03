AI Personal Assistant Backend Guide

(Local ChatGPT + Automation Engine)

Project: AI Personal Assistant (OpenClaw Inspired)
Stack:

Node.js
Express
MongoDB
Ollama (Local AI)
Puppeteer
Nodemailer
Telegram Bot
Automation Engine
1️⃣ Backend Folder Structure
server
│
├── src
│
│   ├── actions
│   │   └── actionHandler.js
│
│   ├── bots
│   │   ├── telegramBot.js
│   │   ├── whatsappBot.js
│   │   └── instagramBot.js
│
│   ├── controllers
│   │   └── chatController.js
│
│   ├── middleware
│   │   └── authMiddleware.js
│
│   ├── models
│   │   ├── User.js
│   │   └── Chat.js
│
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── chatRoutes.js
│
│   ├── services
│   │
│   │   ├── aiService.js
│   │   ├── actionService.js
│   │   ├── emailService.js
│   │
│   │   └── brain
│   │       ├── aiEngine.js
│   │       ├── intentDetector.js
│   │       └── memoryManager.js
│
│   ├── utils
│   │   ├── logger.js
│   │   └── helpers.js
│
│   ├── voice
│   │   └── voiceAssistant.js
│
│   └── app.js
│
├── logs
│   └── server.log
│
├── testAI.js
├── server.js
├── .env
└── package.json
2️⃣ Backend Data Flow

User Request Flow

User
 ↓
Frontend
 ↓
POST /api/chat
 ↓
chatRoutes.js
 ↓
chatController.js
 ↓
AI Planner
 ↓
Action Handler OR AI Response
 ↓
MongoDB Save
 ↓
Response to User
3️⃣ Chat Processing Flow
chatController.js

1. User message receive
2. intentDetector check
3. aiEngine decision
4. actionHandler execute
5. AI response generate
6. chat save MongoDB
7. return response
4️⃣ AI Engine Flow
User Message
      ↓
Intent Detector
      ↓
AI Planner
      ↓
Action Handler
      ↓
AI Model (Ollama)
      ↓
Memory Manager
      ↓
Response
5️⃣ Important Backend Commands

Server start

npm install
npm run dev

or

node server.js

Nodemon

npx nodemon server.js

Test AI

node testAI.js

Voice assistant

node src/voice/voiceAssistant.js
6️⃣ Environment Variables

.env

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/ai-assistant

JWT_SECRET=supersecret

EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=app_password

OLLAMA_URL=http://localhost:11434
7️⃣ Required Software

Install these:

Node.js
https://nodejs.org
MongoDB
https://www.mongodb.com/try/download/community
Ollama
https://ollama.ai

Run model:

ollama run phi3
8️⃣ Windows PATH Setup (IMPORTANT)

Add these to PATH.

C:\Program Files\nodejs
C:\Users\hp\AppData\Roaming\npm
C:\Users\hp\Downloads\sox-14-4-2
C:\Users\hp\AppData\Local\Programs\Ollama

Check:

node -v
npm -v
npx -v
sox --version
ollama -v
9️⃣ Backend Debug Checklist

If error comes check:

1 Server running
node server.js
2 MongoDB running
mongod
3 Ollama running
ollama run phi3
4 Logs

Check

logs/server.log
🔟 API Endpoints

Auth

POST /api/auth/register
POST /api/auth/login

Chat

POST /api/chat
GET /api/chat/history
11️⃣ Postman Test

POST

http://localhost:5000/api/chat

Body

{
 "message":"open youtube"
}

Headers

Authorization: Bearer TOKEN
Content-Type: application/json
12️⃣ Current Working Features

Your AI can already:

✅ Open Google
✅ Open YouTube
✅ Open Telegram
✅ Open Facebook
✅ Open GitHub
✅ Google search
✅ YouTube search
✅ Send email
✅ Open calculator
✅ Open notepad
✅ Create file
✅ Return time/date

13️⃣ Future Improvements

(Next Level Features)

Voice AI

Speech to text

WhatsApp AI

WhatsApp automation

Telegram AI

Bot commands

Instagram AI

DM automation

Screen Control

Open apps

File Manager

Create delete move files

Task Scheduler

Auto tasks

AI Memory

Long term memory

Self Learning AI

Adaptive responses

AI OS

Control full computer

14️⃣ Security Improvements

Future:

JWT refresh tokens
Rate limiting
Input sanitization
Encrypted logs

15️⃣ Performance Improvements

Future:

Redis cache
Streaming responses
Worker threads
Task queue

16️⃣ Deployment Future

Future deploy:

Docker
AWS
Vercel
Railway
17️⃣ Backend Health Check
GET /

Response

AI Personal Assistant is running
18️⃣ Logs System

Logs stored here

logs/server.log

Example

User message: open youtube
Action check: open youtube
Opened YouTube
Action reply: YouTube opened
19️⃣ Important Files

Main files

server.js
app.js
chatController.js
actionHandler.js
aiService.js
aiEngine.js
intentDetector.js
memoryManager.js
20️⃣ Backend Status

Current project level:

⭐ Advanced Backend Project

Features:

Local AI
Automation
Chat Engine
Action System
Bots
Voice AI
Memory System
Next Step

अब हम करेंगे:

FRONTEND

Tech:

React
TailwindCSS
Framer Motion
Axios

हम बनाएंगे:

AI Chat UI
Voice button
Command input
Chat history
Automation dashboard