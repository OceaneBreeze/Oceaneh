import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import Badge from '../ui/Badge'
import { formatCurrency } from '../../utils/format'

/** The special rotates through the menu by day of week — no manual updates needed. */
export const specialOfTheDay = (meals) =>
  meals.length ? meals[new Date().getDay() % meals.length] : null

export default function DailySpecial({ meals, onOrder }) {
  const meal = specialOfTheDay(meals)
  if (!meal) return null

  return (
    <section id="daily-special" className="section">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid overflow-hidden rounded-4xl bg-gradient-to-br from-brand-500 to-brand-700 lg:grid-cols-2"
        >
          <div className="p-8 text-white sm:p-12">
            <Badge tone="slate" className="bg-white/20 text-white">
              <Sparkles className="h-3.5 w-3.5" /> Daily Special
            </Badge>
            <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">{meal.name}</h2>
            <p className="mt-3 max-w-md text-white/85">{meal.description}</p>
            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-4xl font-extrabold">{formatCurrency(meal.price)}</span>
              <span className="pb-1 text-sm text-white/70">includes a free serving of gravy today</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="secondary" size="lg" onClick={() => onOrder?.(meal)}>
                Add to cart
              </Button>
              <Button to="/menu" variant="outline" size="lg" className="border-white/60 bg-transparent text-white hover:text-white">
                Browse full menu
              </Button>
            </div>
          </div>
          <FoodImage src={meal.image} alt={meal.name} className="min-h-[280px] lg:min-h-full" />
        </motion.div>
      </div>
    </section>
  )
}
