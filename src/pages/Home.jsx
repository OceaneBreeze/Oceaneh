import { useMemo } from 'react'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/home/Hero'
import StatsSection from '../components/home/StatsSection'
import Testimonials from '../components/home/Testimonials'
import HowItWorks from '../components/home/HowItWorks'
import DailySpecial from '../components/home/DailySpecial'
import GallerySection from '../components/home/GallerySection'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import MealCard from '../components/menu/MealCard'
import MealSkeleton from '../components/menu/MealSkeleton'
import { useMeals } from '../hooks/useMeals'
import { useReviews } from '../hooks/useReviews'
import { useCart } from '../context/CartContext'
import { averageRating } from '../services/reviewService'

export default function Home() {
  const { meals, loading } = useMeals()
  const { reviews } = useReviews()
  const { addItem } = useCart()

  const popular = useMemo(() => meals.slice(0, 3), [meals])
  const ratings = useMemo(
    () => Object.fromEntries(meals.map((meal) => [meal.id, averageRating(reviews, meal.id)])),
    [meals, reviews],
  )

  return (
    <>
      <Hero />

      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="left"
              eyebrow="Popular meals"
              title="Our most ordered plates"
              subtitle="Every meal is R60 and comes freshly cooked the same morning."
            />
            <Button to="/menu" variant="outline">
              Full menu <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 3 }).map((_, index) => <MealSkeleton key={index} />)
              : popular.map((meal, index) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    index={index}
                    rating={ratings[meal.id]}
                    onAdd={addItem}
                    onCustomise={() => addItem(meal, 1, [])}
                  />
                ))}
          </div>
        </div>
      </section>

      <DailySpecial meals={meals} onOrder={(meal) => addItem(meal, 1, [])} />
      <StatsSection />
      <HowItWorks />
      <Testimonials />
      <GallerySection />

      <section className="section">
        <div className="container-page">
          <div className="overflow-hidden rounded-4xl bg-slate-900 px-8 py-14 text-center dark:bg-slate-900">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Ready for tomorrow morning?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              Place your order before 9:00 AM and we will be at your door between 9:00 AM and 10:00 AM.
            </p>
            <Button to="/menu" size="lg" className="mt-8">
              Order Now <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
