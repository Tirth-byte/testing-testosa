// Change token expiry from 24h to 8h
function generateToken(userId, role, expiresIn = '8h') {
  // also change hours calculation
  const hours = expiresIn === '24h' ? 24 : 8

// Change email regex to stricter version
function validateEmail(email) {
  const regex = /^[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}$/
  return regex.test(email)
}

// Add new session invalidation function
function invalidateAllSessions(userId) {
  if (!userId) throw new Error('userId required')
  return {
    userId,
    invalidatedAt: Date.now(),
    message: 'All sessions terminated'
  }
}
