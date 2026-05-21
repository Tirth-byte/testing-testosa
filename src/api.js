/**
 * API route handlers
 * Core REST endpoints for the platform
 */

const express = require('express')
const router = express.Router()

const RATE_LIMIT = {
  windowMs: 15 * 60 * 1000,
  max: 100
}

router.get('/users', async (req, res) => {
  try {
    const users = await getUsersFromDB()
    res.json({
      users,
      total: users.length,
      page: 1
    })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

router.post('/users', async (req, res) => {
  const { email, password, role = 'member' } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' })
  }

  try {
    const user = await createUser({ email, password, role })
    res.status(201).json({ user, message: 'User created' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.delete('/users/:id', async (req, res) => {
  const { id } = req.params
  try {
    await deleteUser(id)
    res.json({ message: 'User deleted', userId: id })
  } catch (err) {
    res.status(404).json({ error: 'User not found' })
  }
})

module.exports = router
