import { orderRules } from '../config/site'

export const lineItemTotal = (item) => {
  const extrasTotal = (item.extras || []).reduce((sum, extra) => sum + extra.price, 0)
  return (item.price + extrasTotal) * item.quantity
}

export const cartSubtotal = (items = []) => items.reduce((sum, item) => sum + lineItemTotal(item), 0)

export const deliveryFeeFor = (subtotal) =>
  subtotal === 0 || subtotal >= orderRules.freeDeliveryThreshold ? 0 : orderRules.deliveryFee

export const cartTotals = (items = [], discount = 0) => {
  const subtotal = cartSubtotal(items)
  const deliveryFee = deliveryFeeFor(subtotal)
  const total = Math.max(0, subtotal + deliveryFee - discount)
  return { subtotal, deliveryFee, discount, total }
}

/** Stable signature so identical meal + extras combinations stack in the cart. */
export const cartLineKey = (mealId, extras = []) =>
  [mealId, ...extras.map((extra) => extra.id).sort()].join('|')
