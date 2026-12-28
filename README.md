# BUDDY

**Buddy** is a full-stack streaming AI chat application featuring persistent chat history and granular token analytics. Built with Next.js, Groq, and MongoDB.

![Chat screen](docs/chat.png)


## Key Features

- **User Authentication & Privacy:** Secure email/password login ensuring isolated, private chat histories for every user.
- **Real-Time Streaming:** Fast, token-by-token AI responses powered by Groq.
- **Chat Management:** Full CRUD support to organize, rename, and delete past conversations.
- **Interactive Controls:** Seamlessly stop generation mid-stream, copy responses, or regenerate replies.
- **Usage & Cost Dashboard:** Per-user tracking of token consumption and estimated API costs.
- **Built-in Protection:** Integrated rate limiting to prevent abuse and manage API quotas.
- **Responsive Design:** Clean, adaptive interface optimized for both desktop and mobile devices.
  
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
