import Rating from '../ui/Rating'
import FoodImage from '../ui/FoodImage'
import { formatDate, initials } from '../../utils/format'

export default function ReviewCard({ review, mealName }) {
  return (
    <article className="card p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-forest/10 text-sm font-bold text-forest dark:text-forest-100">
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{review.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {mealName ? `${mealName} • ` : ''}
            {formatDate(review.createdAt)}
          </p>
        </div>
      </div>
      <Rating value={review.rating} className="mt-4" />
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
      {review.photo && (
        <FoodImage src={review.photo} alt={`Photo from ${review.name}`} className="mt-4 aspect-video rounded-2xl" />
      )}
    </article>
  )
}
