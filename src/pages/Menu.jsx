import { useMemo, useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import MealCard from '../components/menu/MealCard'
import MealFilters from '../components/menu/MealFilters'
import MealModal from '../components/menu/MealModal'
import MealSkeleton from '../components/menu/MealSkeleton'
import SectionHeading from '../components/ui/SectionHeading'
import EmptyState from '../components/ui/EmptyState'
import CountdownTimer from '../components/home/CountdownTimer'
import DailySpecial from '../components/home/DailySpecial'
import ExtrasSelector from '../components/menu/ExtrasSelector'
import { useMeals } from '../hooks/useMeals'
import { useReviews } from '../hooks/useReviews'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useOrderWindow } from '../hooks/useOrderWindow'
import { averageRating } from '../services/reviewService'

export default function Menu() {
  const { meals, loading } = useMeals()
  const { reviews } = useReviews()
  const { addItem } = useCart()
  const { favorites } = useFavorites()
  const { message } = useOrderWindow()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const priceCeiling = Math.max(100, ...meals.map((meal) => meal.price))
  const [maxPrice, setMaxPrice] = useState(200)
  const [customising, setCustomising] = useState(null)

  const ratings = useMemo(
    () => Object.fromEntries(meals.map((meal) => [meal.id, averageRating(reviews, meal.id)])),
    [meals, reviews],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return meals.filter((meal) => {
      const matchesTerm =
        !term ||
        meal.name.toLowerCase().includes(term) ||
        meal.description.toLowerCase().includes(term) ||
        (meal.categories || []).some((item) => item.includes(term))
      const matchesCategory = category === 'all' || (meal.categories || []).includes(category)
      const matchesPrice = meal.price <= maxPrice
      const matchesFavorite = !favoritesOnly || favorites.includes(meal.id)
      return matchesTerm && matchesCategory && matchesPrice && matchesFavorite
    })
  }, [meals, query, category, maxPrice, favoritesOnly, favorites])

  return (
    <>
      <section className="bg-gradient-to-b from-cream to-white py-12 dark:from-slate-900 dark:to-slate-950">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow="Our menu"
            title="Every meal R60, cooked this morning"
            subtitle={message}
          />
          <div className="mt-8 max-w-sm">
            <CountdownTimer compact />
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-page grid gap-8 lg:grid-cols-[300px_1fr]">
          <aside>
            <MealFilters
              query={query}
              onQueryChange={setQuery}
              category={category}
              onCategoryChange={setCategory}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              priceCeiling={priceCeiling}
              favoritesOnly={favoritesOnly}
              onFavoritesOnlyChange={setFavoritesOnly}
            />
          </aside>

          <div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {loading
                ? Array.from({ length: 4 }).map((_, index) => <MealSkeleton key={index} />)
                : filtered.map((meal, index) => (
                    <MealCard
                      key={meal.id}
                      meal={meal}
                      index={index}
                      rating={ratings[meal.id]}
                      onAdd={addItem}
                      onCustomise={setCustomising}
                    />
                  ))}
            </div>

            {!loading && filtered.length === 0 && (
              <EmptyState
                icon={UtensilsCrossed}
                title="No meals match your search"
                description="Try clearing the filters or searching for “chicken”, “beef”, “pap” or “rice”."
              />
            )}

            <div className="mt-12 card p-6">
              <h2 className="font-display text-xl font-bold">Extras you can add to any meal</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Choose extras while customising a meal — they are added to that meal in your cart.
              </p>
              <div className="mt-5">
                <ExtrasSelector selected={[]} onToggle={() => setCustomising(meals[0] || null)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DailySpecial meals={meals} onOrder={(meal) => addItem(meal, 1, [])} />

      <MealModal
        meal={customising}
        open={Boolean(customising)}
        onClose={() => setCustomising(null)}
        onAdd={addItem}
      />
    </>
  )
}
