# Vibely - Backend (Server)

Minimal Express + Mongoose scaffold for authentication and posts.

## MongoDB Setup

This project uses **MongoDB Atlas** (cloud-hosted MongoDB). 

### Option 1: Use MongoDB Atlas (Recommended for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up or log in with your email
3. Create a free cluster (M0 Sandbox - Free tier)
4. Create a database user with password
5. Get your connection string and add it to `.env`:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/vibely?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-here
```

### Option 2: Local Development (No MongoDB Required)

For local development without MongoDB, use the built-in JSON file storage:

```env
USE_LOCAL_DB=true
JWT_SECRET=your-secret-key-here
```

Data will be stored in `server/data/` folder as JSON files.

---

## Setup (Windows - cmd.exe)

```cmd
cd "h:\projects_Business\Vibely [Mern Stack]\Source_code\server"
npm install
copy .env.example .env
# edit .env to add MONGO_URI and JWT_SECRET
npm run dev
```

Server starts on `http://localhost:5000` (default). API endpoints:
- `POST /api/auth/register` { firstName,lastName,email,password }
- `POST /api/auth/login` { email,password }
- `GET /api/posts/feed`
- `POST /api/posts/create`

Add Socket.io, Multer and Cloudinary integration as next steps.
