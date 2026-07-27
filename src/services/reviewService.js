import { addDoc, collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { firestore, isFirebaseConfigured } from '../firebase/config'
import { localStore } from './localStore'
import { seedReviews } from '../data/reviews'

const COLLECTION = 'reviews'

export const subscribeToReviews = (onChange, onError) => {
  if (!isFirebaseConfigured) {
    localStore.seed(COLLECTION, seedReviews)
    return localStore.subscribe(COLLECTION, (reviews) =>
      onChange([...reviews].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))),
    )
  }
  return onSnapshot(
    query(collection(firestore, COLLECTION), orderBy('createdAt', 'desc')),
    (snapshot) => onChange(snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))),
    onError,
  )
}

export const createReview = async (review) => {
  const payload = { ...review, createdAt: new Date().toISOString() }
  if (!isFirebaseConfigured) return localStore.add(COLLECTION, payload)
  const created = await addDoc(collection(firestore, COLLECTION), payload)
  return { id: created.id, ...payload }
}

export const averageRating = (reviews = [], mealId) => {
  const relevant = mealId ? reviews.filter((review) => review.mealId === mealId) : reviews
  if (!relevant.length) return { average: 0, count: 0 }
  const total = relevant.reduce((sum, review) => sum + Number(review.rating || 0), 0)
  return { average: Math.round((total / relevant.length) * 10) / 10, count: relevant.length }
}
