# Express RAG Blog App

A full-stack blog application with Retrieval-Augmented Generation (RAG) powered semantic search and streaming AI chat over blog posts.

## Demo

[![Watch Demo Video](https://img.shields.io/badge/%E2%96%B6%20Watch%20Demo%20Video-Streamable-0F90FA?style=for-the-badge)](https://streamable.com/rzikf7)

## Features

- **JWT Authentication** — User registration, login, and protected routes with `bcrypt` password hashing.
- **Blog CRUD** — Create, read, update, and delete blog posts with ownership checks.
- **Background RAG Ingestion** — Creating or updating posts enqueues an async BullMQ job (backed by Redis) that chunks post content, generates Cohere embeddings (`embed-english-v3.0`), and upserts vectors into Pinecone.
- **Semantic Search & Q&A** — Ask questions against indexed blog posts using Pinecone similarity search and Cohere (`command-r-plus-08-2024`).
- **Streaming AI Chat** — Real-time token-by-token RAG chat responses streamed to the React UI.

## Architecture

```mermaid
flowchart LR
    Client["React Web Client<br/>(ui-blog-app-react-main)"]
    API["Express + TS API<br/>(blog-app-express-main)"]
    DB[("PostgreSQL<br/>(Neon)")]
    Queue[("Redis<br/>(BullMQ Queue)")]
    Worker["BullMQ RAG Worker"]
    Cohere["Cohere AI<br/>(Embed v3 / Command R+)"]
    Pinecone[("Pinecone<br/>(Vector DB)")]

    Client <-- "REST (/auth, /posts, /ai/ask)<br/>& SSE (/ai/ask-stream)" --> API
    API <--> DB
    API -- "Enqueue Ingest Job" --> Queue
    Queue -- "Process Job" --> Worker
    Worker -- "Chunk & Embed Post" --> Cohere
    Worker -- "Upsert Vectors" --> Pinecone
    API -- "Embed Query & Generate/Stream" --> Cohere
    API <-- "Top-K Vector Search" --> Pinecone
```

## Tech Stack

### Backend (`blog-app-express-main`)
- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Database & ORM:** PostgreSQL (Neon), Sequelize
- **Queue & Cache:** Redis (Upstash / local), BullMQ, ioredis
- **AI & Vector Search:** Cohere (`cohere-ai`), Pinecone (`@pinecone-database/pinecone`)
- **Auth:** JSON Web Tokens (`jsonwebtoken`), `bcrypt`

### Frontend (`ui-blog-app-react-main`)
- **Framework:** React 18, TypeScript, Vite
- **Routing & HTTP:** React Router v7, Axios

## Project Structure

```text
express-rag-blog-app/
├── blog-app-express-main/     # Express + TypeScript API, BullMQ worker, RAG services
│   ├── src/
│   │   ├── config/            # PostgreSQL, Pinecone, Redis configuration
│   │   ├── controller/        # Auth, Posts, and RAG controllers
│   │   ├── middleware/        # JWT authentication & ownership guards
│   │   ├── models/            # Sequelize User & Post models
│   │   ├── queues/            # BullMQ RAG ingestion queue
│   │   ├── router/            # API routes (/auth, /posts, /ai)
│   │   ├── seeder/            # Sample technology posts seeder
│   │   ├── services/          # Embedding, ingestion, and RAG query services
│   │   └── worker/            # BullMQ background worker
│   └── .env.example
└── ui-blog-app-react-main/    # React + Vite frontend
    ├── src/
    │   ├── api/               # Axios client with auth interceptor
    │   ├── components/        # NavigationBar, PostCard, ProtectedRoute, LoadingState
    │   └── pages/             # Login, Posts, PostDetail, Search, Chat
    └── .env.example
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (e.g. [Neon](https://neon.tech))
- Redis instance (e.g. [Upstash](https://upstash.com) or local Redis)
- [Cohere](https://cohere.com) API key
- [Pinecone](https://www.pinecone.io) API key and index (dimension `1024` for `embed-english-v3.0`)

### 1. Backend Setup

```bash
cd blog-app-express-main
npm install
cp .env.example .env
```

Fill in the values in `blog-app-express-main/.env`, then start the dev server:

```bash
npm run dev
```

Optional — seed sample blog posts (requires an existing user matching `TARGET_USER_EMAIL` in `src/seeder/seeder.ts`):

```bash
npm run seed
```

### 2. Frontend Setup

```bash
cd ui-blog-app-react-main
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` and connects to the API at `http://localhost:3000` by default.

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/register` | No | Register a new user |
| `POST` | `/auth/login` | No | Login and receive JWT |
| `GET` | `/posts/getAllPosts` | Yes | List all blog posts |
| `GET` | `/posts/getPostById/:postId` | Yes | Fetch a single post by ID |
| `POST` | `/posts/createPost` | Yes | Create a post and enqueue RAG indexing |
| `PUT` | `/posts/updatePost/:postId` | Yes | Update own post and re-index |
| `DELETE` | `/posts/deletePost/:postId` | Yes | Delete own post |
| `POST` | `/ai/ask` | Yes | Ask a question over indexed posts |
| `POST` | `/ai/ask-stream` | No | Stream a RAG chat response |

## Available Scripts

**Backend (`blog-app-express-main`):**
- `npm run dev` — Start development server with hot reload (`tsx watch`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled server
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run seed` — Seed sample posts

**Frontend (`ui-blog-app-react-main`):**
- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check and build for production
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run `tsc --noEmit`

## License

Copyright (c) 2026 Ahmad Hayat. All rights reserved. See [LICENSE](./LICENSE) for details.
