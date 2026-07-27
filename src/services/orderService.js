import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
} from 'firebase/firestore'
import { firestore, isFirebaseConfigured } from '../firebase/config'
import { localStore } from './localStore'

const COLLECTION = 'orders'

const byNewest = (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()

export const buildOrderNumber = () => {
  const now = new Date()
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  return `MM-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export const createOrder = async (order) => {
  const payload = {
    ...order,
    orderNumber: order.orderNumber || buildOrderNumber(),
    status: 'Pending',
    createdAt: new Date().toISOString(),
    statusHistory: [{ status: 'Pending', at: new Date().toISOString() }],
  }
  if (!isFirebaseConfigured) return localStore.add(COLLECTION, payload)
  const created = await addDoc(collection(firestore, COLLECTION), payload)
  return { id: created.id, ...payload }
}

export const subscribeToOrders = (onChange, onError) => {
  if (!isFirebaseConfigured) {
    return localStore.subscribe(COLLECTION, (orders) => onChange([...orders].sort(byNewest)))
  }
  return onSnapshot(
    query(collection(firestore, COLLECTION), orderBy('createdAt', 'desc')),
    (snapshot) => onChange(snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))),
    onError,
  )
}

export const subscribeToCustomerOrders = (userId, onChange, onError) => {
  if (!userId) {
    onChange([])
    return () => {}
  }
  if (!isFirebaseConfigured) {
    return localStore.subscribe(COLLECTION, (orders) =>
      onChange(orders.filter((order) => order.userId === userId).sort(byNewest)),
    )
  }
  return onSnapshot(
    query(collection(firestore, COLLECTION), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    (snapshot) => onChange(snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))),
    onError,
  )
}

export const updateOrderStatus = async (order, status) => {
  const entry = { status, at: new Date().toISOString() }
  const patch = { status, statusHistory: [...(order.statusHistory || []), entry] }
  if (!isFirebaseConfigured) return localStore.update(COLLECTION, order.id, patch)
  await updateDoc(doc(firestore, COLLECTION, order.id), patch)
  return { ...order, ...patch }
}
