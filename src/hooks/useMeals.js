import { useEffect, useState } from 'react'
import { subscribeToMeals } from '../services/mealService'

/** Live menu subscription (Firestore or the demo store). */
export function useMeals() {
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = subscribeToMeals(
      (next) => {
        setMeals(next)
        setLoading(false)
      },
      (subscriptionError) => {
        setError(subscriptionError)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { meals, loading, error }
}
