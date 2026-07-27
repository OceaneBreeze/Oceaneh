import { motion } from 'framer-motion'
import { Heart, Plus, Timer } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import QuantitySelector from '../ui/QuantitySelector'
import Rating from '../ui/Rating'
import { formatCurrency } from '../../utils/format'
import { useFavorites } from '../../context/FavoritesContext'
import { useState } from 'react'

export default function MealCard({ meal, rating, onAdd, onCustomise, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const [quantity, setQuantity] = useState(1)
  const favorite = isFavorite(meal.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.4) }}
      whileHover={{ y: -6 }}
      className="card group flex flex-col overflow-hidden"
    >
      <div className="relative">
        <FoodImage src={meal.image} alt={meal.name} className="aspect-[4/3]" imgClassName="group-hover:scale-105 transition duration-700" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {(meal.tags || []).map((tag) => (
            <Badge key={tag} tone="brand" className="bg-white/95 backdrop-blur">
              {tag}
            </Badge>
          ))}
          {meal.available === false && <Badge tone="red">Sold out</Badge>}
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(meal.id)}
          aria-pressed={favorite}
          aria-label={favorite ? `Remove ${meal.name} from favourites` : `Save ${meal.name} to favourites`}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-slate-500 shadow-sm transition hover:scale-110 dark:bg-slate-800"
        >
          <Heart className={`h-5 w-5 ${favorite ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold">{meal.name}</h3>
          <span className="whitespace-nowrap font-display text-xl font-extrabold text-brand">
            {formatCurrency(meal.price)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">{meal.description}</p>

        <div className="mt-4 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <Rating value={rating?.average || 0} count={rating?.count} />
          <span className="inline-flex items-center gap-1">
            <Timer className="h-3.5 w-3.5" /> {meal.prepMinutes || 25} min
          </span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <QuantitySelector value={quantity} onChange={setQuantity} size="sm" />
          <Button
            className="flex-1"
            disabled={meal.available === false}
            onClick={() => {
              onAdd(meal, quantity)
              setQuantity(1)
            }}
          >
            <Plus className="h-4 w-4" /> Add to cart
          </Button>
        </div>
        <button
          type="button"
          onClick={() => onCustomise(meal)}
          className="mt-3 text-xs font-semibold text-brand underline-offset-4 hover:underline"
        >
          Add extras & customise
        </button>
      </div>
    </motion.article>
  )
}
