import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { auth, firestore, isFirebaseConfigured } from '../firebase/config'
import { localStore } from '../services/localStore'
import { adminEmails } from '../config/site'

const AuthContext = createContext(null)
const SESSION_KEY = 'mm:session'
const USERS = 'users'

const isAdminEmail = (email = '') => adminEmails.includes(email.toLowerCase())

const buildProfile = ({ uid, email, name = '', phone = '' }) => ({
  uid,
  email,
  name,
  phone,
  addresses: [],
  isAdmin: isAdminEmail(email),
  createdAt: new Date().toISOString(),
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadFirebaseProfile = useCallback(async (firebaseUser) => {
    const reference = doc(firestore, USERS, firebaseUser.uid)
    const snapshot = await getDoc(reference)
    if (!snapshot.exists()) {
      const profile = buildProfile({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || '',
      })
      await setDoc(reference, profile)
      return profile
    }
    const profile = snapshot.data()
    return { ...profile, uid: firebaseUser.uid, isAdmin: profile.isAdmin || isAdminEmail(firebaseUser.email) }
  }, [])

  useEffect(() => {
    if (!isFirebaseConfigured) {
      const sessionId = localStorage.getItem(SESSION_KEY)
      if (sessionId) {
        const profile = localStore.list(USERS).find((item) => item.uid === sessionId)
        if (profile) setUser(profile)
      }
      setLoading(false)
      return undefined
    }
    return onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser ? await loadFirebaseProfile(firebaseUser) : null)
      setLoading(false)
    })
  }, [loadFirebaseProfile])

  const signUp = useCallback(async ({ name, email, password, phone }) => {
    if (!isFirebaseConfigured) {
      const existing = localStore.list(USERS).find((item) => item.email === email.toLowerCase())
      if (existing) throw new Error('An account with this email already exists.')
      const profile = buildProfile({ uid: `local-${Date.now()}`, email: email.toLowerCase(), name, phone })
      localStore.add(USERS, { ...profile, id: profile.uid })
      localStorage.setItem(SESSION_KEY, profile.uid)
      setUser(profile)
      return profile
    }
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName: name })
    const profile = buildProfile({ uid: credential.user.uid, email, name, phone })
    await setDoc(doc(firestore, USERS, credential.user.uid), profile)
    setUser(profile)
    return profile
  }, [])

  const signIn = useCallback(async ({ email, password }) => {
    if (!isFirebaseConfigured) {
      const normalised = email.toLowerCase()
      let profile = localStore.list(USERS).find((item) => item.email === normalised)
      if (!profile) {
        // Demo mode has no password store: unknown emails get an account created
        // on first sign in so the flow can be explored without Firebase.
        profile = buildProfile({ uid: `local-${Date.now()}`, email: normalised })
        localStore.add(USERS, { ...profile, id: profile.uid })
      }
      localStorage.setItem(SESSION_KEY, profile.uid)
      setUser(profile)
      return profile
    }
    const credential = await signInWithEmailAndPassword(auth, email, password)
    const profile = await loadFirebaseProfile(credential.user)
    setUser(profile)
    return profile
  }, [loadFirebaseProfile])

  const signOut = useCallback(async () => {
    if (!isFirebaseConfigured) {
      localStorage.removeItem(SESSION_KEY)
      setUser(null)
      return
    }
    await firebaseSignOut(auth)
    setUser(null)
  }, [])

  const persist = useCallback(
    async (patch) => {
      if (!user) return null
      const next = { ...user, ...patch }
      if (!isFirebaseConfigured) localStore.update(USERS, user.uid, patch)
      else await updateDoc(doc(firestore, USERS, user.uid), patch)
      setUser(next)
      return next
    },
    [user],
  )

  const saveAddress = useCallback(
    (address) => {
      const addresses = [...(user?.addresses || [])]
      const index = addresses.findIndex((item) => item.label === address.label)
      if (index >= 0) addresses[index] = address
      else addresses.push(address)
      return persist({ addresses })
    },
    [persist, user],
  )

  const removeAddress = useCallback(
    (label) => persist({ addresses: (user?.addresses || []).filter((item) => item.label !== label) }),
    [persist, user],
  )

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: Boolean(user?.isAdmin),
      demoMode: !isFirebaseConfigured,
      signUp,
      signIn,
      signOut,
      updateAccount: persist,
      saveAddress,
      removeAddress,
    }),
    [user, loading, signUp, signIn, signOut, persist, saveAddress, removeAddress],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
