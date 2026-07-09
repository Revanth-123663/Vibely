const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const uploadController = require('../controllers/uploadController')
const auth = require('../middleware/auth')

// store uploads in ./uploads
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

// Protected upload endpoint (single file)
router.post('/', auth, upload.single('file'), uploadController.upload)

// Public upload endpoint for unauthenticated uploads (e.g., profile avatars during signup)
router.post('/public', upload.single('file'), uploadController.upload)

module.exports = router
