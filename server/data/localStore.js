const fs = require('fs').promises
const path = require('path')

const dataDir = path.join(__dirname, '..', 'data')
const usersFile = path.join(dataDir, 'users.json')
const postsFile = path.join(dataDir, 'posts.json')

async function ensureFiles() {
  try { await fs.mkdir(dataDir, { recursive: true }) } catch (e) {}
  try { await fs.access(usersFile) } catch (e) { await fs.writeFile(usersFile, '[]') }
  try { await fs.access(postsFile) } catch (e) { await fs.writeFile(postsFile, '[]') }
}

async function readJSON(file) {
  const txt = await fs.readFile(file, 'utf8')
  return JSON.parse(txt || '[]')
}

async function writeJSON(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2))
}

async function createUser({ firstName, lastName, email, password, avatar }) {
  await ensureFiles()
  const users = await readJSON(usersFile)
  const id = Date.now().toString(36) + '-' + Math.round(Math.random()*1e9)
  const user = { id, firstName, lastName, email, password, avatar: avatar||'', followers: [], following: [], createdAt: new Date().toISOString() }
  users.push(user)
  await writeJSON(usersFile, users)
  return user
}

async function getUserByEmail(email) {
  await ensureFiles()
  const users = await readJSON(usersFile)
  return users.find(u => u.email === email)
}

async function getUserById(id) {
  await ensureFiles()
  const users = await readJSON(usersFile)
  return users.find(u => u.id === id)
}

async function createPost({ author, content, media }) {
  await ensureFiles()
  const posts = await readJSON(postsFile)
  const id = Date.now().toString(36) + '-' + Math.round(Math.random()*1e9)
  const post = { id, author, content: content||'', media: media||'', likes: [], comments: [], createdAt: new Date().toISOString() }
  posts.unshift(post)
  await writeJSON(postsFile, posts)
  return post
}

async function getFeed() {
  await ensureFiles()
  const posts = await readJSON(postsFile)
  return posts.sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt))
}

async function getPostById(id) {
  await ensureFiles()
  const posts = await readJSON(postsFile)
  return posts.find(p => p.id === id)
}

async function updatePost(updated) {
  await ensureFiles()
  const posts = await readJSON(postsFile)
  const idx = posts.findIndex(p => p.id === updated.id)
  if (idx === -1) throw new Error('Post not found')
  posts[idx] = updated
  await writeJSON(postsFile, posts)
  return posts[idx]
}

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  createPost,
  getFeed,
  getPostById,
  updatePost,
}
