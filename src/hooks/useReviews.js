import { useEffect, useState } from 'react'
import { subscribeToReviews } from '../services/reviewService'

export function useReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToReviews(
      (next) => {
        setReviews(next)
        setLoading(false)
      },
      () => setLoading(false),
    )
    return unsubscribe
  }, [])

  return { reviews, loading }
}
