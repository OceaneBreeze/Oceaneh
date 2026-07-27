import { useEffect, useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import QuantitySelector from '../ui/QuantitySelector'
import ExtrasSelector from './ExtrasSelector'
import { formatCurrency } from '../../utils/format'

/** Customise a meal (quantity + extras) before adding it to the cart. */
export default function MealModal({ meal, open, onClose, onAdd }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState([])

  useEffect(() => {
    if (open) {
      setQuantity(1)
      setSelectedExtras([])
    }
  }, [open, meal?.id])

  if (!meal) return null

  const toggleExtra = (extra) =>
    setSelectedExtras((current) =>
      current.some((item) => item.id === extra.id)
        ? current.filter((item) => item.id !== extra.id)
        : [...current, extra],
    )

  const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0)
  const total = (meal.price + extrasTotal) * quantity

  return (
    <Modal open={open} onClose={onClose} title={meal.name} maxWidth="max-w-xl">
      <FoodImage src={meal.image} alt={meal.name} className="aspect-[16/9] rounded-2xl" />
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{meal.description}</p>

      <div className="mt-5 space-y-5">
        <ExtrasSelector selected={selectedExtras} onToggle={toggleExtra} />

        <div className="flex items-center justify-between gap-4">
          <span className="label mb-0">Quantity</span>
          <QuantitySelector value={quantity} onChange={setQuantity} />
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
          <span className="text-sm font-semibold">Total</span>
          <span className="font-display text-2xl font-extrabold text-brand">{formatCurrency(total)}</span>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={() => {
            onAdd(meal, quantity, selectedExtras)
            onClose()
          }}
        >
          Add {quantity} to cart
        </Button>
      </div>
    </Modal>
  )
}
