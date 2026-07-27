import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../components/ui/Button'
import FoodImage from '../components/ui/FoodImage'
import { useAuth } from '../context/AuthContext'
import { isValidEmail, isValidPhone } from '../utils/format'

export default function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!isValidEmail(form.email)) return toast.error('Enter a valid email address')
    if (!isValidPhone(form.phone)) return toast.error('Enter a valid South African phone number')
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')

    setSubmitting(true)
    try {
      await signUp(form)
      toast.success('Account created — welcome to Morning Meals!')
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(error.message || 'Could not create your account')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-page section grid gap-10 lg:grid-cols-2">
      <FoodImage src="/images/gallery-5.jpg" alt="Morning meal bowl" className="hidden rounded-4xl lg:block" />
      <div className="mx-auto w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold">Create your account</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Save your addresses, reorder in one tap and earn a loyalty point on every order.
        </p>

        <form onSubmit={onSubmit} className="card mt-6 space-y-4 p-6">
          {[
            { id: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
            { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
            { id: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
            { id: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
          ].map((field) => (
            <div key={field.id}>
              <label className="label" htmlFor={`register-${field.id}`}>
                {field.label}
              </label>
              <input
                id={`register-${field.id}`}
                type={field.type}
                required
                className="input"
                autoComplete={field.autoComplete}
                value={form[field.id]}
                onChange={(event) => setForm({ ...form, [field.id]: event.target.value })}
              />
            </div>
          ))}
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create account'}
          </Button>
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
