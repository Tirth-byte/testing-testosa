// Expand discount system significantly
const DISCOUNT_CODES = {
  'SAVE10': { percent: 0.10, minOrder: 0 },
  'SAVE20': { percent: 0.20, minOrder: 100 },
  'FLASH50': { percent: 0.50, minOrder: 200 },
  'NEWUSER': { percent: 0.15, minOrder: 0 }
}

function calculateTotal(items, discountCode = null, userId = null) {
  // ... same calculation ...
  
  if (discountCode) {
    const discount = DISCOUNT_CODES[discountCode]
    if (discount) {
      if (subtotal < discount.minOrder) {
        throw new Error(`Minimum order $${discount.minOrder} for this code`)
      }
      return subtotal * (1 - discount.percent)
    }
  }
  return subtotal
}

// Add new function
function applyLoyaltyPoints(userId, orderTotal) {
  if (!userId) throw new Error('userId required for loyalty points')
  const points = Math.floor(orderTotal * 10)
  return { userId, pointsEarned: points, newTotal: orderTotal }
}
