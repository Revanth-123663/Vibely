const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const postController = require('../controllers/postController')
const auth = require('../middleware/auth')

// Multer storage for post media
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'))
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    const name = `${Date.now()}-${Math.round(Math.random()*1e9)}${ext}`
    cb(null, name)
  }
})
const upload = multer({ storage })

// Create post (requires auth) - with optional file upload
router.post('/', auth, upload.single('media'), postController.create)
router.post('/create', auth, upload.single('media'), postController.create)

// Get feed (public)
router.get('/feed', postController.feed)

// Like/unlike a post (toggle)
router.post('/:id/like', auth, postController.like)

// Add comment
router.post('/:id/comment', auth, postController.comment)

// Edit post
router.put('/:id', auth, postController.edit)

// Delete post
router.delete('/:id', auth, postController.delete)

module.exports = router
