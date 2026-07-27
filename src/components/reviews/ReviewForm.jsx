import { useState } from 'react'
import toast from 'react-hot-toast'
import { ImagePlus } from 'lucide-react'
import Button from '../ui/Button'
import Rating from '../ui/Rating'
import { createReview } from '../../services/reviewService'
import { uploadMealImage } from '../../services/mealService'
import { useAuth } from '../../context/AuthContext'

export default function ReviewForm({ meals }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', mealId: meals[0]?.id || '', comment: '' })
  const [rating, setRating] = useState(5)
  const [photo, setPhoto] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.comment.trim()) {
      toast.error('Please add your name and a comment')
      return
    }
    setSubmitting(true)
    try {
      await createReview({ ...form, rating, photo, userId: user?.uid || null })
      setForm({ name: form.name, mealId: form.mealId, comment: '' })
      setPhoto('')
      setRating(5)
      toast.success('Thank you for your review!')
    } catch (error) {
      toast.error(error.message || 'Could not save your review')
    } finally {
      setSubmitting(false)
    }
  }

  const onPhotoChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setPhoto(await uploadMealImage(file))
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6">
      <h3 className="font-display text-xl font-bold">Rate your meal</h3>

      <div>
        <span className="label">Your rating</span>
        <Rating value={rating} onChange={setRating} size="lg" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="review-name">
            Name
          </label>
          <input
            id="review-name"
            className="input"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Thandi M."
          />
        </div>
        <div>
          <label className="label" htmlFor="review-meal">
            Meal
          </label>
          <select
            id="review-meal"
            className="input"
            value={form.mealId}
            onChange={(event) => setForm({ ...form, mealId: event.target.value })}
          >
            {meals.map((meal) => (
              <option key={meal.id} value={meal.id}>
                {meal.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="review-comment">
          Comment
        </label>
        <textarea
          id="review-comment"
          className="input min-h-24"
          value={form.comment}
          onChange={(event) => setForm({ ...form, comment: event.target.value })}
          placeholder="Tell other customers what you thought…"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-300">
          <ImagePlus className="h-4 w-4" /> {photo ? 'Photo added' : 'Upload a photo'}
          <input type="file" accept="image/*" className="sr-only" onChange={onPhotoChange} />
        </label>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Sending…' : 'Submit review'}
        </Button>
      </div>
    </form>
  )
}
