# Vibely 💬

A full-stack social media web application built with the MERN stack. Users can sign up, create posts with images, like and comment, view stories, get real-time notifications, and browse other profiles.

## Tech Stack

**Frontend (client/)**
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Axios
- Socket.io client (real-time notifications)

**Backend (server/)**
- Node.js + Express
- MongoDB with Mongoose (or a built-in local JSON database for easy demo)
- JWT authentication with bcrypt password hashing
- Multer for image uploads
- Socket.io (real-time events)

## Features

- User registration & login (JWT based)
- Create posts with text and image uploads
- Like / unlike and comment on posts
- Personal feed and explore page
- Stories section
- Notifications derived from likes and comments (with real-time toasts)
- User profiles and settings
- Dark mode

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### 1. Backend

```bash
cd server
npm install
copy .env.example .env    # on Mac/Linux: cp .env.example .env
npm run dev
```

The API starts at `http://localhost:5000`. By default `USE_LOCAL_DB=true`, so it runs with a local JSON database — no MongoDB setup needed. To use MongoDB Atlas instead, put your connection string in `MONGO_URI` inside `.env` and set `USE_LOCAL_DB=false`.

### 2. Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Project Structure

```
Source_code/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── pages/       # Landing, Login, Signup, Dashboard, Profile, ...
│       ├── components/  # PostCard, Feed, Stories, layout, UI kit
│       └── context/     # Auth context (JWT + socket)
└── server/          # Express backend
    ├── routes/          # auth, posts, users, uploads, notifications
    ├── controllers/     # business logic
    ├── middleware/      # JWT auth middleware
    ├── models/          # Mongoose schemas (User, Post)
    └── lib/             # local JSON DB fallback
```

## Environment Variables (server/.env)

| Variable | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `USE_LOCAL_DB` | `true` = local JSON storage, `false` = MongoDB |
| `MONGO_URI` | MongoDB connection string (only if `USE_LOCAL_DB=false`) |
| `JWT_SECRET` | Secret used to sign login tokens |

> ⚠️ Never commit your real `.env` file. Only `.env.example` belongs in the repository.
