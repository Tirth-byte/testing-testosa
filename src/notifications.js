/**
 * Notification system
 * Email and push notification handlers
 */

async function sendEmail(to, subject, body, options = {}) {
  if (!to || !subject || !body) {
    throw new Error('To, subject and body are required')
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(to)) {
    throw new Error('Invalid email address')
  }

  return {
    messageId: `msg_${Date.now()}`,
    to,
    subject,
    sentAt: new Date().toISOString(),
    status: 'sent'
  }
}

async function sendPushNotification(userId, title, message) {
  if (!userId || !title || !message) {
    throw new Error('userId, title and message required')
  }

  return {
    notificationId: `notif_${Date.now()}`,
    userId,
    title,
    deliveredAt: new Date().toISOString()
  }
}

module.exports = { sendEmail, sendPushNotification }
