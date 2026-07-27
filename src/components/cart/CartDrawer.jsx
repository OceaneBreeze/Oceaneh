import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useOrderWindow } from '../../hooks/useOrderWindow'
import { formatCurrency } from '../../utils/format'
import { lineItemTotal } from '../../utils/cart'
import { orderRules } from '../../config/site'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import QuantitySelector from '../ui/QuantitySelector'

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQuantity, removeItem, clearCart, totals, count } = useCart()
  const { message } = useOrderWindow()

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-label="Shopping cart"
        >
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            onClick={closeCart}
            role="presentation"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-slate-950"
          >
            <header className="flex items-center justify-between border-b border-slate-200 px-6 py-5 dark:border-slate-800">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <ShoppingBag className="h-5 w-5 text-brand" /> Your cart
                {count > 0 && <span className="text-sm font-semibold text-slate-400">({count})</span>}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-brand/10 text-3xl">
                      🍽️
                    </span>
                    <p className="mt-4 font-display text-lg font-bold">Your cart is empty</p>
                    <p className="mt-1 text-sm text-slate-500">Every meal is R60 — add your favourite.</p>
                    <Button to="/menu" className="mt-5" onClick={closeCart}>
                      Browse the menu
                    </Button>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <motion.li
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 rounded-3xl border border-slate-200 p-3 dark:border-slate-800"
                    >
                      <FoodImage src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-2xl" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate font-bold">{item.name}</p>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name} from cart`}
                            className="rounded-full p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        {item.extras?.length > 0 && (
                          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                            + {item.extras.map((extra) => extra.name).join(', ')}
                          </p>
                        )}
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <QuantitySelector
                            value={item.quantity}
                            min={1}
                            size="sm"
                            onChange={(quantity) => setQuantity(item.key, quantity)}
                          />
                          <span className="font-display font-extrabold text-brand">
                            {formatCurrency(lineItemTotal(item))}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-slate-200 px-6 py-5 dark:border-slate-800">
                <p className="mb-4 rounded-2xl bg-brand/10 px-4 py-2.5 text-xs font-semibold text-brand-700 dark:text-brand-200">
                  {message}
                </p>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500 dark:text-slate-400">Subtotal</dt>
                    <dd className="font-semibold">{formatCurrency(totals.subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500 dark:text-slate-400">Delivery fee</dt>
                    <dd className="font-semibold">
                      {totals.deliveryFee === 0 ? 'Free' : formatCurrency(totals.deliveryFee)}
                    </dd>
                  </div>
                  {totals.subtotal < orderRules.freeDeliveryThreshold && (
                    <p className="text-xs text-slate-500">
                      Spend {formatCurrency(orderRules.freeDeliveryThreshold - totals.subtotal)} more for free
                      delivery.
                    </p>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
                    <dt className="font-display text-base font-bold">Grand total</dt>
                    <dd className="font-display text-xl font-extrabold text-brand">
                      {formatCurrency(totals.total)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 flex gap-2">
                  <Button to="/checkout" className="flex-1" size="lg" onClick={closeCart}>
                    Checkout
                  </Button>
                  <Button variant="ghost" onClick={clearCart}>
                    Clear
                  </Button>
                </div>
              </footer>
            )}
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
