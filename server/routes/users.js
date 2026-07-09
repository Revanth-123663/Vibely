const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const mongoose = require('mongoose')

// Support both mongoose model and local DB
let UserModel = null
try { UserModel = require('../models/User') } catch(e) {}

const localDb = require('../lib/localDb')

// Check if we should use MongoDB or local DB
const useLocalDb = () => {
  return process.env.USE_LOCAL_DB === 'true' || 
         !process.env.MONGO_URI || 
         mongoose.connection.readyState !== 1
}

// GET /api/users - list users (public)
router.get('/', async (req, res) => {
  try {
    if (UserModel && !useLocalDb()) {
      const users = await UserModel.find().select('-password').lean()
      return res.json(users)
    }
    const users = localDb.getAllUsers()
    // strip password before sending
    const safe = users.map(u => ({ ...u, password: undefined }))
    return res.json(safe)
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }) }
})

// GET /api/users/:id - get single user (public)
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id
    if (UserModel && !useLocalDb()) {
      const user = await UserModel.findById(id).select('-password').lean()
      if (!user) return res.status(404).json({ message: 'User not found' })
      return res.json(user)
    }
    const user = localDb.findUserById(id)
    if (!user) return res.status(404).json({ message: 'User not found' })
    const safe = { ...user, password: undefined }
    return res.json(safe)
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }) }
})

module.exports = router
