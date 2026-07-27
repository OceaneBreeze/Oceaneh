import { useEffect, useMemo, useState } from 'react'
import { orderRules } from '../config/site'
import { countdownParts, earliestDeliveryDate, isBeforeCutoff, nextCutoff } from '../utils/time'

/**
 * Single source of truth for the 9:00 AM ordering rule: whether same-day
 * delivery is still possible and how long is left until ordering closes.
 */
export function useOrderWindow() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  return useMemo(() => {
    const openForToday = isBeforeCutoff(now)
    return {
      now,
      openForToday,
      cutoffLabel: orderRules.cutoffLabel,
      deliveryWindow: orderRules.deliveryWindow,
      earliestDate: earliestDeliveryDate(now),
      countdown: countdownParts(nextCutoff(now), now),
      message: openForToday
        ? `Order before ${orderRules.cutoffLabel} for delivery today between ${orderRules.deliveryWindow}.`
        : `Orders placed after ${orderRules.cutoffLabel} will be delivered tomorrow.`,
    }
  }, [now])
}
