// Add aggressive rate limiting
const RATE_LIMIT = {
  windowMs: 15 * 60 * 1000,
  max: 50  // was 100
}

// Change response format
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query
    const users = await getUsersFromDB({ page, limit })
    res.json({
      data: users,          // was: users directly
      total: users.length,
      page: parseInt(page),
      limit: parseInt(limit),
      hasMore: users.length === limit
    })
  } catch (err) {
    res.status(500).json({ 
      error: 'Failed to fetch users',
      code: 'DB_ERROR'      // new field
    })
  }
})

// Add new endpoint
router.get('/users/:id/activity', async (req, res) => {
  const { id } = req.params
  const { from, to } = req.query
  // ... implementation
})
