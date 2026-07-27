import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import FoodImage from '../components/ui/FoodImage'

export default function Login() {
  const { signIn, demoMode } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const profile = await signIn(form)
      toast.success(`Welcome back${profile.name ? `, ${profile.name.split(' ')[0]}` : ''}!`)
      navigate(location.state?.from || (profile.isAdmin ? '/admin' : '/dashboard'), { replace: true })
    } catch (error) {
      toast.error(error.message || 'Could not sign in')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-page section grid gap-10 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Sign in to track orders, reorder favourites and collect loyalty points.
        </p>

        {demoMode && (
          <p className="mt-4 rounded-2xl bg-brand/10 px-4 py-3 text-xs font-semibold text-brand-700 dark:text-brand-200">
            Demo mode: Firebase is not configured, so any email signs you in. Use
            admin@morningmeals.co.za to see the admin dashboard.
          </p>
        )}

        <form onSubmit={onSubmit} className="card mt-6 space-y-4 p-6">
          <div>
            <label className="label" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              className="input"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              minLength={6}
              className="input"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </Button>
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            New here?{' '}
            <Link to="/register" className="font-semibold text-brand hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>

      <FoodImage
        src="/images/gallery-2.jpg"
        alt="Freshly prepared meal"
        className="hidden rounded-4xl lg:block"
      />
    </div>
  )
}
