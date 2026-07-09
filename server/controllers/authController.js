const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const localDb = require('../lib/localDb')

// Check if we should use local DB
const useLocalDb = () => {
  return process.env.USE_LOCAL_DB === 'true' || 
         !process.env.MONGO_URI || 
         mongoose.connection.readyState !== 1
}

// Register
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, avatar } = req.body
    if (!firstName || !lastName || !email || !password) return res.status(400).json({ message: 'Missing fields' })

    if (useLocalDb()) {
      const existing = localDb.findUserByEmail(email)
      if (existing) return res.status(400).json({ message: 'Email already exists' })

      const hashed = await bcrypt.hash(password, 10)
      const user = localDb.createUser({ firstName, lastName, email, password: hashed, avatar })
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
      return res.json({ user: { id: user.id, email: user.email, firstName: user.firstName, avatar: user.avatar }, token })
    }

    // Mongoose path
    const User = require('../models/User')
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already exists' })
    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ firstName, lastName, email, password: hashed, avatar })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
    res.json({ user: { id: user._id, email: user.email, firstName: user.firstName, avatar: user.avatar }, token })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (useLocalDb()) {
      const user = localDb.findUserByEmail(email)
      if (!user) return res.status(400).json({ message: 'Invalid credentials' })
      const ok = await bcrypt.compare(password, user.password)
      if (!ok) return res.status(400).json({ message: 'Invalid credentials' })
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
      return res.json({ user: { id: user.id, email: user.email, firstName: user.firstName, avatar: user.avatar }, token })
    }

    const User = require('../models/User')
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
    res.json({ user: { id: user._id, email: user.email, firstName: user.firstName, avatar: user.avatar }, token })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
