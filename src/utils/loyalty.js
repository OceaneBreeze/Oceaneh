import { loyaltyTiers } from '../config/site'

/** One loyalty point is earned per completed order. */
export const pointsForOrders = (orders = []) =>
  orders.filter((order) => order.status !== 'Cancelled').length

export const nextTier = (points = 0) => loyaltyTiers.find((tier) => tier.points > points) || null

export const unlockedTiers = (points = 0) => loyaltyTiers.filter((tier) => tier.points <= points)

export const tierProgress = (points = 0) => {
  const tier = nextTier(points)
  if (!tier) return 100
  const previous = [...loyaltyTiers].reverse().find((item) => item.points <= points)
  const floor = previous ? previous.points : 0
  return Math.round(((points - floor) / (tier.points - floor)) * 100)
}
