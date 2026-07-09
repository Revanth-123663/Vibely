const fs = require('fs')
const path = require('path')

const DATA_PATH = path.join(__dirname, '..', 'data', 'localdb.json')

function ensureDataFile() {
  const dir = path.dirname(DATA_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DATA_PATH)) {
    const initial = { users: [], posts: [] }
    fs.writeFileSync(DATA_PATH, JSON.stringify(initial, null, 2))
  }
}

function read() {
  ensureDataFile()
  const raw = fs.readFileSync(DATA_PATH, 'utf8')
  return JSON.parse(raw)
}

function write(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2))
}

// Users
function createUser(user) {
  const db = read()
  const id = Date.now().toString(36) + Math.round(Math.random()*1e6).toString(36)
  const newUser = { id, ...user, createdAt: new Date().toISOString() }
  db.users.push(newUser)
  write(db)
  return newUser
}

function findUserByEmail(email) {
  const db = read()
  return db.users.find(u => u.email === email)
}

function findUserById(id) {
  const db = read()
  return db.users.find(u => u.id === id || u._id === id)
}

// Posts
function createPost(post) {
  const db = read()
  const id = Date.now().toString(36) + Math.round(Math.random()*1e6).toString(36)
  // Normalize author to object { id, firstName, lastName, email, avatar }
  let authorObj = null
  if (post.author && typeof post.author === 'string') {
    authorObj = db.users.find(u => u.id === post.author || u._id === post.author) || { id: post.author }
  } else if (post.author && typeof post.author === 'object') {
    authorObj = post.author
  }
  const newPost = { id, ...post, author: authorObj, likes: [], comments: [], createdAt: new Date().toISOString() }
  db.posts.unshift(newPost)
  write(db)
  return newPost
}

function getFeed() {
  const db = read()
  return db.posts
}

function findPostById(id) {
  const db = read()
  return db.posts.find(p => p.id === id || p._id === id)
}

function savePosts(posts) {
  const db = read()
  db.posts = posts
  write(db)
}

// Helpers for comments and likes to centralize author resolution
function addComment(postId, authorId, text) {
  const db = read()
  const post = db.posts.find(p => p.id === postId || p._id === postId)
  if (!post) return null
  const author = db.users.find(u => u.id === authorId || u._id === authorId)
  const comment = { 
    id: Date.now().toString(36), 
    author: author ? { id: author.id || author._id, firstName: author.firstName, lastName: author.lastName, avatar: author.avatar } : { id: authorId }, 
    text, 
    createdAt: new Date().toISOString() 
  }
  post.comments = post.comments || []
  post.comments.push(comment)
  write(db)
  return comment
}

function toggleLike(postId, userId) {
  const db = read()
  const post = db.posts.find(p => p.id === postId || p._id === postId)
  if (!post) return null
  post.likes = post.likes || []
  const idx = post.likes.findIndex(l => l === userId)
  if (idx === -1) post.likes.push(userId)
  else post.likes.splice(idx, 1)
  write(db)
  return post
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  createPost,
  getFeed,
  findPostById,
  savePosts,
  addComment,
  toggleLike,
  // return array of users
  getAllUsers: function() { const db = read(); return db.users }
}
