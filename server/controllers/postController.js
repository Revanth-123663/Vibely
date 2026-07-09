const mongoose = require('mongoose')
const localDb = require('../lib/localDb')

// Check if we should use local DB
const useLocalDb = () => {
  return process.env.USE_LOCAL_DB === 'true' || 
         !process.env.MONGO_URI || 
         mongoose.connection.readyState !== 1
}

// Create post
exports.create = async (req, res) => {
  try {
    const author = req.user && req.user.id ? req.user.id : req.body.author
    const { content } = req.body
    
    // Handle media - either from file upload or URL in body
    let media = req.body.media
    if (req.file) {
      // File was uploaded via multer - create URL path
      media = `/uploads/${req.file.filename}`
    }
    
    if (useLocalDb()) {
      const post = localDb.createPost({ author, content, media })
      return res.json(post)
    }
    const Post = require('../models/Post')
    const post = await Post.create({ author, content, media })
    res.json(post)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

  // Edit post
  exports.edit = async (req, res) => {
    try {
      const userId = req.user.id
      const { id } = req.params
      const { content, media } = req.body
      if (useLocalDb()) {
        const posts = localDb.getFeed()
        const post = posts.find(p => p.id === id || p._id === id)
        if (!post) return res.status(404).json({ message: 'Post not found' })
        // Only author can edit
        const authorId = post.author && post.author.id ? post.author.id : post.author
        if (authorId !== userId) return res.status(403).json({ message: 'Forbidden' })
        post.content = content !== undefined ? content : post.content
        post.media = media !== undefined ? media : post.media
        localDb.savePosts(posts)
        return res.json(post)
      }
      const Post = require('../models/Post')
      const post = await Post.findById(id)
      if (!post) return res.status(404).json({ message: 'Post not found' })
      if (post.author.toString() !== userId) return res.status(403).json({ message: 'Forbidden' })
      if (content !== undefined) post.content = content
      if (media !== undefined) post.media = media
      await post.save()
      res.json(post)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

  // Delete post
  exports.delete = async (req, res) => {
    try {
      const userId = req.user.id
      const { id } = req.params
      if (useLocalDb()) {
        const posts = localDb.getFeed()
        const idx = posts.findIndex(p => p.id === id || p._id === id)
        if (idx === -1) return res.status(404).json({ message: 'Post not found' })
        const post = posts[idx]
        const authorId = post.author && post.author.id ? post.author.id : post.author
        if (authorId !== userId) return res.status(403).json({ message: 'Forbidden' })
        posts.splice(idx, 1)
        localDb.savePosts(posts)
        return res.json({ ok: true })
      }
      const Post = require('../models/Post')
      const post = await Post.findById(id)
      if (!post) return res.status(404).json({ message: 'Post not found' })
      if (post.author.toString() !== userId) return res.status(403).json({ message: 'Forbidden' })
      await post.deleteOne()
      res.json({ ok: true })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  }

// Feed
exports.feed = async (req, res) => {
  try {
    if (useLocalDb()) {
      const posts = localDb.getFeed()
      return res.json(posts)
    }
    const Post = require('../models/Post')
    const posts = await Post.find().sort({ createdAt: -1 }).limit(50).populate('author', 'firstName lastName avatar')
    res.json(posts)
  } catch (err) { res.status(500).json({ error: err.message }) }
}

// Like/unlike
exports.like = async (req, res) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    if (useLocalDb()) {
      const post = localDb.toggleLike(id, userId)
      if (!post) return res.status(404).json({ message: 'Post not found' })
      // emit notification
      try { const io = req.app.get('io'); if (io) io.emit('notification', { type: 'like', postId: id, by: userId }) } catch(e){}
      return res.json(post)
    }
    const Post = require('../models/Post')
    const post = await Post.findById(id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    const idx = post.likes.findIndex(l => l.toString() === userId)
    if (idx === -1) post.likes.push(userId)
    else post.likes.splice(idx, 1)
    await post.save()
    const populated = await Post.findById(id).populate('author', 'firstName lastName avatar')
    res.json(populated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Comment
exports.comment = async (req, res) => {
  try {
    const userId = req.user.id
    const { id } = req.params
    const { text } = req.body
    if (!text) return res.status(400).json({ message: 'Comment text required' })
    if (useLocalDb()) {
      const comment = localDb.addComment(id, userId, text)
      if (!comment) return res.status(404).json({ message: 'Post not found' })
      try { const io = req.app.get('io'); if (io) io.emit('notification', { type: 'comment', postId: id, by: userId }) } catch(e){}
      return res.json(comment)
    }
    const Post = require('../models/Post')
    const post = await Post.findById(id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    post.comments.push({ author: userId, text })
    await post.save()
    await post.populate('comments.author', 'firstName lastName avatar')
    try { const io = req.app.get('io'); if (io) io.emit('notification', { type: 'comment', postId: id, by: userId }) } catch(e){}
    res.json(post.comments)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
