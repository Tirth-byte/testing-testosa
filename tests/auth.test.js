const {
  validateEmail,
  hashPassword,
  generateToken,
  verifyToken,
  checkPermission
} = require('../src/auth')

describe('validateEmail', () => {
  test('returns true for valid emails', () => {
    expect(validateEmail('user@example.com')).toBe(true)
    expect(validateEmail('test.user@domain.co.in')).toBe(true)
    expect(validateEmail('user+tag@gmail.com')).toBe(true)
  })

  test('returns false for invalid emails', () => {
    expect(validateEmail('invalid')).toBe(false)
    expect(validateEmail('test@')).toBe(false)
    expect(validateEmail('@domain.com')).toBe(false)
    expect(validateEmail('')).toBe(false)
  })
})

describe('hashPassword', () => {
  test('hashes valid password successfully', () => {
    const hash = hashPassword('securepass123')
    expect(hash).toBeTruthy()
    expect(typeof hash).toBe('string')
    expect(hash.length).toBeGreaterThan(0)
  })

  test('throws for password under 8 chars', () => {
    expect(() => hashPassword('short')).toThrow(
      'Password must be at least 8 characters'
    )
  })

  test('throws for empty password', () => {
    expect(() => hashPassword('')).toThrow()
    expect(() => hashPassword(null)).toThrow()
  })
})

describe('generateToken', () => {
  test('generates valid token with userId and role', () => {
    const token = generateToken('user_123', 'admin')
    expect(token).toBeTruthy()
    expect(typeof token).toBe('string')
  })

  test('throws without userId', () => {
    expect(() => generateToken('', 'admin')).toThrow()
  })

  test('throws without role', () => {
    expect(() => generateToken('user_123', '')).toThrow()
  })
})

describe('verifyToken', () => {
  test('verifies a valid token correctly', () => {
    const token = generateToken('user_123', 'admin')
    const result = verifyToken(token)
    expect(result.valid).toBe(true)
    expect(result.userId).toBe('user_123')
    expect(result.role).toBe('admin')
  })

  test('rejects invalid token', () => {
    const result = verifyToken('not-a-valid-token')
    expect(result.valid).toBe(false)
  })

  test('rejects expired token', () => {
    const payload = {
      userId: 'user_123',
      role: 'admin',
      createdAt: Date.now() - 86400000,
      expiresAt: Date.now() - 1000
    }
    const expired = Buffer.from(JSON.stringify(payload)).toString('base64')
    const result = verifyToken(expired)
    expect(result.valid).toBe(false)
    expect(result.reason).toBe('Token expired')
  })
})

describe('checkPermission', () => {
  test('admin can access member routes', () => {
    expect(checkPermission('admin', 'member')).toBe(true)
  })

  test('viewer cannot access admin routes', () => {
    expect(checkPermission('viewer', 'admin')).toBe(false)
  })
})
