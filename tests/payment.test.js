const {
  calculateTotal,
  validateCard,
  processRefund
} = require('../src/payment')

describe('calculateTotal', () => {
  test('calculates basic total correctly', () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 3 }
    ]
    expect(calculateTotal(items)).toBe(350)
  })

  test('applies valid discount code', () => {
    const items = [{ price: 100, quantity: 1 }]
    expect(calculateTotal(items, 'SAVE10')).toBe(90)
    expect(calculateTotal(items, 'SAVE20')).toBe(80)
  })

  test('ignores invalid discount code', () => {
    const items = [{ price: 100, quantity: 1 }]
    expect(calculateTotal(items, 'FAKE50')).toBe(100)
  })

  test('throws for empty items array', () => {
    expect(() => calculateTotal([])).toThrow()
  })

  test('throws for negative price', () => {
    expect(() => calculateTotal([
      { price: -10, quantity: 1 }
    ])).toThrow()
  })
})

describe('validateCard', () => {
  test('validates correct 16-digit card', () => {
    expect(validateCard('1234567890123456')).toBe(true)
    expect(validateCard('1234 5678 9012 3456')).toBe(true)
    expect(validateCard('1234-5678-9012-3456')).toBe(true)
  })

  test('rejects invalid cards', () => {
    expect(validateCard('1234')).toBe(false)
    expect(validateCard('abcd5678901234567')).toBe(false)
  })
})

describe('processRefund', () => {
  test('creates refund with valid inputs', () => {
    const refund = processRefund('order_123', 50, 'Item damaged')
    expect(refund.refundId).toBeTruthy()
    expect(refund.status).toBe('pending')
    expect(refund.amount).toBe(50)
  })

  test('throws without orderId', () => {
    expect(() => processRefund('', 50, 'reason')).toThrow()
  })

  test('throws for negative refund amount', () => {
    expect(() => processRefund('order_123', -10, 'reason')).toThrow()
  })
})
