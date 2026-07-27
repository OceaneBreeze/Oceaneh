import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { firestore, storage, isFirebaseConfigured } from '../firebase/config'
import { localStore } from './localStore'
import { seedMeals } from '../data/meals'

const COLLECTION = 'meals'

/** Subscribes to the menu. Returns an unsubscribe function. */
export const subscribeToMeals = (onChange, onError) => {
  if (!isFirebaseConfigured) {
    localStore.seed(COLLECTION, seedMeals)
    return localStore.subscribe(COLLECTION, (meals) =>
      onChange([...meals].sort((a, b) => (a.order || 0) - (b.order || 0))),
    )
  }
  return onSnapshot(
    query(collection(firestore, COLLECTION), orderBy('order', 'asc')),
    (snapshot) => onChange(snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))),
    onError,
  )
}

export const createMeal = async (meal) => {
  if (!isFirebaseConfigured) return localStore.add(COLLECTION, meal)
  const created = await addDoc(collection(firestore, COLLECTION), meal)
  return { id: created.id, ...meal }
}

export const updateMeal = async (id, patch) => {
  if (!isFirebaseConfigured) return localStore.update(COLLECTION, id, patch)
  await updateDoc(doc(firestore, COLLECTION, id), patch)
  return { id, ...patch }
}

export const deleteMeal = async (id) => {
  if (!isFirebaseConfigured) return localStore.remove(COLLECTION, id)
  return deleteDoc(doc(firestore, COLLECTION, id))
}

export const seedMenu = async () => {
  if (!isFirebaseConfigured) {
    localStore.write(COLLECTION, seedMeals)
    return seedMeals
  }
  await Promise.all(seedMeals.map((meal) => setDoc(doc(firestore, COLLECTION, meal.id), meal)))
  return seedMeals
}

/**
 * Uploads a meal photo to Firebase Storage. In demo mode the image is kept as a
 * local object URL so the admin dashboard stays fully usable offline.
 */
export const uploadMealImage = async (file) => {
  if (!isFirebaseConfigured || !storage) return URL.createObjectURL(file)
  const path = `meals/${Date.now()}-${file.name.replace(/\s+/g, '-')}`
  const snapshot = await uploadBytes(ref(storage, path), file)
  return getDownloadURL(snapshot.ref)
}
