import emailjs from '@emailjs/browser'
import { site, orderRules } from '../config/site'
import { formatCurrency } from '../utils/format'

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

export const isEmailConfigured = Boolean(
  emailConfig.serviceId && emailConfig.templateId && emailConfig.publicKey,
)

export const orderSummaryText = (order) => {
  const lines = order.items.map((item) => {
    const extras = item.extras?.length ? ` (+ ${item.extras.map((extra) => extra.name).join(', ')})` : ''
    return `• ${item.quantity} x ${item.name}${extras}`
  })
  return [
    `Order ${order.orderNumber}`,
    ...lines,
    `Subtotal: ${formatCurrency(order.totals.subtotal)}`,
    `Delivery: ${formatCurrency(order.totals.deliveryFee)}`,
    `Total: ${formatCurrency(order.totals.total)}`,
    `Delivery date: ${order.delivery.date} (${order.delivery.slot})`,
    `Address: ${order.customer.address}`,
    `Payment: ${order.payment.label}`,
  ].join('\n')
}

/** Sends the confirmation email through EmailJS when credentials are present. */
export const sendOrderEmail = async (order) => {
  if (!isEmailConfigured) return { sent: false, reason: 'EmailJS not configured' }
  await emailjs.send(
    emailConfig.serviceId,
    emailConfig.templateId,
    {
      to_name: order.customer.name,
      to_email: order.customer.email,
      order_number: order.orderNumber,
      order_summary: orderSummaryText(order),
      delivery_window: orderRules.deliveryWindow,
      business_name: site.name,
    },
    { publicKey: emailConfig.publicKey },
  )
  return { sent: true }
}

export const whatsappLink = (message) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const whatsappOrderLink = (order) =>
  whatsappLink(`Hi ${site.name}! I have just placed an order.\n\n${orderSummaryText(order)}`)

/**
 * SMS-ready hook: point this at Clickatell / Twilio / BulkSMS from a backend
 * function. Kept as a single entry point so no UI code changes are needed.
 */
export const sendOrderSms = async (order) => ({
  queued: false,
  to: order.customer.phone,
  body: `Morning Meals: order ${order.orderNumber} confirmed for ${order.delivery.date} between ${orderRules.deliveryWindow}.`,
})

/** Browser push notifications for order status updates (progressive enhancement). */
export const requestPushPermission = async () => {
  if (typeof Notification === 'undefined') return 'unsupported'
  if (Notification.permission !== 'default') return Notification.permission
  return Notification.requestPermission()
}

export const pushNotify = (title, body) => {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false
  new Notification(title, { body, icon: '/icons/icon-192.png' })
  return true
}
