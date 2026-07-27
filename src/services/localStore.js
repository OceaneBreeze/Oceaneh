// Tiny persistence layer used when Firebase is not configured (demo mode).
// Mirrors the subset of Firestore semantics the app relies on, including a
// naive change-listener so the UI can stay reactive.
const PREFIX = 'mm:'
const listeners = new Map()

const read = (collection, fallback = []) => {
  try {
    const raw = localStorage.getItem(PREFIX + collection)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const write = (collection, value) => {
  try {
    localStorage.setItem(PREFIX + collection, JSON.stringify(value))
  } catch {
    /* storage full or unavailable — demo data is non critical */
  }
  ;(listeners.get(collection) || []).forEach((listener) => listener(value))
}

export const localStore = {
  read,
  write,
  seed(collection, documents) {
    if (localStorage.getItem(PREFIX + collection) === null) write(collection, documents)
    return read(collection)
  },
  list(collection) {
    return read(collection)
  },
  get(collection, id) {
    return read(collection).find((doc) => doc.id === id) || null
  },
  add(collection, document) {
    const documents = read(collection)
    const id = document.id || `${collection}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    const created = { ...document, id }
    write(collection, [created, ...documents])
    return created
  },
  update(collection, id, patch) {
    const documents = read(collection).map((doc) => (doc.id === id ? { ...doc, ...patch } : doc))
    write(collection, documents)
    return documents.find((doc) => doc.id === id) || null
  },
  remove(collection, id) {
    write(
      collection,
      read(collection).filter((doc) => doc.id !== id),
    )
  },
  subscribe(collection, listener) {
    const current = listeners.get(collection) || []
    listeners.set(collection, [...current, listener])
    listener(read(collection))
    return () => listeners.set(collection, (listeners.get(collection) || []).filter((item) => item !== listener))
  },
}
