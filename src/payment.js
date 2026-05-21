/**
 * Payment processing utilities
 * Handles checkout, discounts, and validation
 */

function calculateTotal(items, discountCode = null) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Items must be a non-empty array')
  }

  const subtotal = items.reduce((sum, item) => {
    if (!item.price || !item.quantity) {
      throw new Error('Each item needs price and quantity')
    }
    if (item.price < 0 || item.quantity < 0) {
      throw new Error('Price and quantity must be positive')
    }
    return sum + (item.price * item.quantity)
  }, 0)

  if (discountCode) {
    const validCodes = { 'SAVE10': 0.10, 'SAVE20': 0.20 }
    if (validCodes[discountCode]) {
      return subtotal * (1 - validCodes[discountCode])
    }
  }

  return subtotal
}

function validateCard(cardNumber) {
  const cleaned = cardNumber.replace(/[\s-]/g, '')
  return cleaned.length === 16 && /^\d+$/.test(cleaned)
}

function processRefund(orderId, amount, reason) {
  if (!orderId) throw new Error('Order ID required')
  if (amount <= 0) throw new Error('Refund amount must be positive')
  if (!reason) throw new Error('Refund reason required')

  return {
    refundId: `ref_${Date.now()}`,
    orderId,
    amount,
    reason,
    status: 'pending',
    processedAt: new Date().toISOString()
  }
}

module.exports = { calculateTotal, validateCard, processRefund }
