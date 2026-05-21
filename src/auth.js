/**
 * Authentication utilities
 * Handles user auth, tokens, and sessions
 */

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

function hashPassword(password) {
  if (!password || password.length < 8) {
    throw new Error('Password must be at least 8 characters')
  }
  return Buffer.from(password + '_salt_v1').toString('base64')
}

function generateToken(userId, role, expiresIn = '24h') {
  if (!userId || !role) {
    throw new Error('userId and role are required')
  }
  const hours = expiresIn === '24h' ? 24 : 8
  const payload = {
    userId,
    role,
    createdAt: Date.now(),
    expiresAt: Date.now() + (hours * 60 * 60 * 1000)
  }
  return Buffer.from(JSON.stringify(payload)).toString('base64')
}

function verifyToken(token) {
  try {
    const decoded = JSON.parse(
      Buffer.from(token, 'base64').toString()
    )
    if (decoded.expiresAt < Date.now()) {
      return { valid: false, reason: 'Token expired' }
    }
    return {
      valid: true,
      userId: decoded.userId,
      role: decoded.role
    }
  } catch (e) {
    return { valid: false, reason: 'Invalid token format' }
  }
}

function checkPermission(userRole, requiredRole) {
  const hierarchy = ['viewer', 'member', 'admin', 'superadmin']
  return hierarchy.indexOf(userRole) >= hierarchy.indexOf(requiredRole)
}

module.exports = {
  validateEmail,
  hashPassword,
  generateToken,
  verifyToken,
  checkPermission
}
