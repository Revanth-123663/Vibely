require('dotenv').config()
const express = require('express')
const http = require('http')
const mongoose = require('mongoose')
const cors = require('cors')

const authRoutes = require('./routes/auth')
const postsRoutes = require('./routes/posts')
const uploadsRoutes = require('./routes/uploads')
const usersRoutes = require('./routes/users')
const notificationsRoutes = require('./routes/notifications')

const app = express()
const server = http.createServer(app)
const { Server } = require('socket.io')
const io = new Server(server, { cors: { origin: '*' } })

// Attach io to app so controllers can emit events
app.set('io', io)

io.on('connection', (socket) => {
  console.log('Socket connected', socket.id)
  socket.on('disconnect', () => console.log('Socket disconnected', socket.id))
})

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/posts', postsRoutes)
app.use('/api/uploads', uploadsRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/notifications', notificationsRoutes)

const path = require('path')
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get('/', (req, res) => res.json({ ok: true, message: 'Vibely API' }))

const PORT = process.env.PORT || 5000

// Choose storage mode. If USE_LOCAL_DB=true, prefer local JSON storage even
// when MONGO_URI is present. This helps development when you want to run
// without an Atlas/remote Mongo instance.
if (process.env.USE_LOCAL_DB === 'true') {
  console.log('USE_LOCAL_DB=true — starting in local DB mode')
  server.listen(PORT, ()=> console.log('Server listening on', PORT))
} else if (process.env.MONGO_URI) {
  // Try to connect to MongoDB
  mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('MongoDB connected')
    server.listen(PORT, ()=> console.log('Server listening on', PORT))
  }).catch(err=>{
    console.error('MongoDB connection error', err)
  })
} else {
  // Fallback to local JSON storage when no MONGO_URI and USE_LOCAL_DB not set
  console.log('MONGO_URI not provided — starting in local DB mode')
  server.listen(PORT, ()=> console.log('Server listening on', PORT))
}

module.exports = { app }
