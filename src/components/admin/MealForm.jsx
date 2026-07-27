import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ImagePlus } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import { createMeal, updateMeal, uploadMealImage } from '../../services/mealService'

const blank = {
  name: '',
  price: 60,
  description: '',
  image: '/images/pap-chicken.jpg',
  categories: [],
  tags: [],
  available: true,
  prepMinutes: 25,
  order: 99,
}

const categoryOptions = ['pap', 'rice', 'chicken', 'beef']

export default function MealForm({ open, meal, onClose }) {
  const [form, setForm] = useState(blank)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setForm(meal ? { ...blank, ...meal } : blank)
  }, [meal, open])

  const toggleCategory = (category) =>
    setForm((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }))

  const onImage = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const image = await uploadMealImage(file)
      setForm((current) => ({ ...current, image }))
    } catch (error) {
      toast.error(error.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.description.trim()) {
      toast.error('Name and description are required')
      return
    }
    setSaving(true)
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        prepMinutes: Number(form.prepMinutes),
        order: Number(form.order),
        tags: typeof form.tags === 'string' ? form.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : form.tags,
      }
      if (meal?.id) await updateMeal(meal.id, payload)
      else await createMeal(payload)
      toast.success(meal ? 'Meal updated' : 'Meal added to the menu')
      onClose()
    } catch (error) {
      toast.error(error.message || 'Could not save the meal')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={meal ? `Edit ${meal.name}` : 'Add a meal'} maxWidth="max-w-2xl">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="meal-name">
              Name
            </label>
            <input
              id="meal-name"
              className="input"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="meal-price">
              Price (R)
            </label>
            <input
              id="meal-price"
              type="number"
              min={0}
              step={5}
              className="input"
              value={form.price}
              onChange={(event) => setForm({ ...form, price: event.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="meal-description">
            Description
          </label>
          <textarea
            id="meal-description"
            className="input min-h-20"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="meal-prep">
              Prep minutes
            </label>
            <input
              id="meal-prep"
              type="number"
              min={5}
              className="input"
              value={form.prepMinutes}
              onChange={(event) => setForm({ ...form, prepMinutes: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="meal-order">
              Sort order
            </label>
            <input
              id="meal-order"
              type="number"
              className="input"
              value={form.order}
              onChange={(event) => setForm({ ...form, order: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="meal-tags">
              Tags (comma separated)
            </label>
            <input
              id="meal-tags"
              className="input"
              value={Array.isArray(form.tags) ? form.tags.join(', ') : form.tags}
              onChange={(event) => setForm({ ...form, tags: event.target.value })}
            />
          </div>
        </div>

        <fieldset>
          <legend className="label">Categories</legend>
          <div className="flex flex-wrap gap-2">
            {categoryOptions.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => toggleCategory(category)}
                aria-pressed={form.categories.includes(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                  form.categories.includes(category)
                    ? 'bg-brand text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex items-center gap-4">
          <FoodImage src={form.image} alt="Meal preview" className="h-20 w-28 shrink-0 rounded-2xl" />
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-300">
            <ImagePlus className="h-4 w-4" /> {uploading ? 'Uploading…' : 'Upload photo'}
            <input type="file" accept="image/*" className="sr-only" onChange={onImage} />
          </label>
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
          <input
            type="checkbox"
            checked={form.available}
            onChange={(event) => setForm({ ...form, available: event.target.checked })}
            className="h-4 w-4 rounded accent-[#FF6B00]"
          />
          Available for ordering
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : meal ? 'Save changes' : 'Add meal'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
