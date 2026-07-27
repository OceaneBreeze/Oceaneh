import { useState } from 'react'
import toast from 'react-hot-toast'
import { Send } from 'lucide-react'
import { isValidEmail } from '../../utils/format'
import { localStore } from '../../services/localStore'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address')
      return
    }
    localStore.add('newsletter', { email, createdAt: new Date().toISOString() })
    setEmail('')
    toast.success('Subscribed! Look out for our daily specials.')
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="input"
      />
      <button
        type="submit"
        aria-label="Subscribe to newsletter"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand text-white transition hover:bg-brand-600"
      >
        <Send className="h-4 w-4" />
      </button>
    </form>
  )
}
