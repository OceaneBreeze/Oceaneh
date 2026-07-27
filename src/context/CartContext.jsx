import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import toast from 'react-hot-toast'
import { cartLineKey, cartTotals } from '../utils/cart'

const CartContext = createContext(null)
const STORAGE_KEY = 'mm:cart'

const readStoredCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function reducer(items, action) {
  switch (action.type) {
    case 'add': {
      const { meal, quantity, extras } = action
      const key = cartLineKey(meal.id, extras)
      const existing = items.find((item) => item.key === key)
      if (existing) {
        return items.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [
        ...items,
        {
          key,
          mealId: meal.id,
          name: meal.name,
          price: meal.price,
          image: meal.image,
          quantity,
          extras,
        },
      ]
    }
    case 'setQuantity':
      return items
        .map((item) => (item.key === action.key ? { ...item, quantity: Math.max(0, action.quantity) } : item))
        .filter((item) => item.quantity > 0)
    case 'remove':
      return items.filter((item) => item.key !== action.key)
    case 'clear':
      return []
    case 'replace':
      return action.items
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, readStoredCart)
  const [isOpen, setIsOpen] = useState(false)
  const [discount, setDiscount] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((meal, quantity = 1, extras = []) => {
    dispatch({ type: 'add', meal, quantity, extras })
    toast.success(`${quantity} x ${meal.name} added to cart`)
    setIsOpen(true)
  }, [])

  const value = useMemo(() => {
    const totals = cartTotals(items, discount)
    return {
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((open) => !open),
      addItem,
      setQuantity: (key, quantity) => dispatch({ type: 'setQuantity', key, quantity }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clearCart: () => dispatch({ type: 'clear' }),
      replaceItems: (nextItems) => dispatch({ type: 'replace', items: nextItems }),
      applyDiscount: setDiscount,
      discount,
      totals,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
    }
  }, [items, isOpen, addItem, discount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
