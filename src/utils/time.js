import { orderRules } from '../config/site'

export const startOfDay = (date = new Date()) => {
  const copy = new Date(date)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export const toISODate = (date = new Date()) => {
  const copy = startOfDay(date)
  const month = String(copy.getMonth() + 1).padStart(2, '0')
  const day = String(copy.getDate()).padStart(2, '0')
  return `${copy.getFullYear()}-${month}-${day}`
}

export const addDays = (date, days) => {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

/** The next moment ordering closes (today at the cutoff, or tomorrow if passed). */
export const nextCutoff = (now = new Date()) => {
  const cutoff = startOfDay(now)
  cutoff.setHours(orderRules.cutoffHour, 0, 0, 0)
  return now >= cutoff ? addDays(cutoff, 1) : cutoff
}

export const isBeforeCutoff = (now = new Date()) => {
  const cutoff = startOfDay(now)
  cutoff.setHours(orderRules.cutoffHour, 0, 0, 0)
  return now < cutoff
}

/** Earliest delivery date allowed for an order placed at `now`. */
export const earliestDeliveryDate = (now = new Date()) =>
  isBeforeCutoff(now) ? toISODate(now) : toISODate(addDays(now, 1))

export const countdownParts = (target, now = new Date()) => {
  const diff = Math.max(0, new Date(target).getTime() - now.getTime())
  return {
    total: diff,
    hours: Math.floor(diff / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  }
}
