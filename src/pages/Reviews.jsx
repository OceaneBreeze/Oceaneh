import { useMemo } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import Rating from '../components/ui/Rating'
import ReviewCard from '../components/reviews/ReviewCard'
import ReviewForm from '../components/reviews/ReviewForm'
import EmptyState from '../components/ui/EmptyState'
import { useReviews } from '../hooks/useReviews'
import { useMeals } from '../hooks/useMeals'
import { averageRating } from '../services/reviewService'

export default function Reviews() {
  const { reviews, loading } = useReviews()
  const { meals } = useMeals()
  const overall = useMemo(() => averageRating(reviews), [reviews])
  const mealNames = useMemo(() => Object.fromEntries(meals.map((meal) => [meal.id, meal.name])), [meals])

  return (
    <div className="container-page section">
      <SectionHeading
        align="left"
        eyebrow="Reviews"
        title="What our customers say"
        subtitle="Rate your meal, leave a comment and upload a photo to help others choose."
      />

      <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl bg-brand/10 px-6 py-5">
        <span className="font-display text-5xl font-extrabold text-brand">
          {overall.average ? overall.average.toFixed(1) : '—'}
        </span>
        <div>
          <Rating value={overall.average} size="lg" />
          <p className="mt-1 text-sm font-semibold text-brand-700 dark:text-brand-200">
            Based on {overall.count} review{overall.count === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {loading ? (
            <p className="text-sm text-slate-500">Loading reviews…</p>
          ) : reviews.length === 0 ? (
            <EmptyState title="No reviews yet" description="Be the first to rate your morning meal." />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} mealName={mealNames[review.mealId]} />
              ))}
            </div>
          )}
        </div>
        <div className="lg:sticky lg:top-24 lg:h-fit">{meals.length > 0 && <ReviewForm meals={meals} />}</div>
      </div>
    </div>
  )
}
