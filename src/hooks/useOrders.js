import { useEffect, useState } from 'react'
import { subscribeToCustomerOrders, subscribeToOrders } from '../services/orderService'

/** Orders for the signed in customer. */
export function useCustomerOrders(userId) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(Boolean(userId))

  useEffect(() => {
    if (!userId) {
      setOrders([])
      setLoading(false)
      return undefined
    }
    setLoading(true)
    return subscribeToCustomerOrders(
      userId,
      (next) => {
        setOrders(next)
        setLoading(false)
      },
      () => setLoading(false),
    )
  }, [userId])

  return { orders, loading }
}

/** Every order — admin only. */
export function useAllOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(
    () =>
      subscribeToOrders(
        (next) => {
          setOrders(next)
          setLoading(false)
        },
        () => setLoading(false),
      ),
    [],
  )

  return { orders, loading }
}
