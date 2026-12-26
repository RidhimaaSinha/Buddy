# MY CHAT

A streaming AI chat app with saved history, built with Next.js, Groq and MongoDB.

![Chat screen](docs/chat.png)

## Features

- Email and password login with private chats per user
- Real time streaming response
- Chat history with rename and delete
- Stop, copy and regenerate replies
- Rate limiting
- Token usage and estimated cost per user
- Responsive UI
  
## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), TypeScript |
| AI | Vercel AI SDK, Groq (`openai/gpt-oss-120b`) |
| Database | MongoDB Atlas, Mongoose |
| Auth | Auth.js |
| Styling | Tailwind CSS, lucide-react |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20.9 or later, a [Groq API key](https://console.groq.com) and a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

```bash
git clone https://github.com/<your-username>/ai-chat-app.git
cd ai-chat-app
npm install
```

Create `.env.local` in the project root:

```dotenv
GROQ_API_KEY=your_groq_key
GROQ_MODEL=openai/gpt-oss-120b
MONGODB_URI=your_mongodb_connection_string
AUTH_SECRET=your_random_secret
```

Generate a secret with `openssl rand -base64 32`, then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
├── (auth)/              # Login and signup with a shared layout
├── api/
│   ├── auth/            # Auth.js route handler
│   └── chat/            # Streaming chat endpoint
├── chat/[id]/           # Chat page
├── globals.css          # Theme colors
├── layout.tsx
└── page.tsx             # Redirects to login or the latest chat
components/              # Chat, sidebar, profile and auth UI
lib/                     # Auth, database, server actions, rate limiting
models/                  # User, Chat and RateLimit schemas
```

## Notes

The cost shown in the app is an estimate based on Groq list prices, which can change. 
