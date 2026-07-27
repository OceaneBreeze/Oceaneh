import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AlertTriangle, MapPin, ShoppingBag } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import FoodImage from '../components/ui/FoodImage'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useOrderWindow } from '../hooks/useOrderWindow'
import { orderRules, paymentMethods } from '../config/site'
import { formatCurrency, isValidEmail, isValidPhone } from '../utils/format'
import { lineItemTotal } from '../utils/cart'
import { addDays, toISODate } from '../utils/time'
import { createOrder } from '../services/orderService'
import { sendOrderEmail, sendOrderSms } from '../services/notificationService'

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  address: '',
  instructions: '',
  date: '',
  slot: orderRules.deliverySlots[0],
  payment: 'cash',
}

export default function Checkout() {
  const { items, totals, clearCart } = useCart()
  const { user, isAuthenticated, saveAddress } = useAuth()
  const { earliestDate, openForToday, message } = useOrderWindow()
  const navigate = useNavigate()

  const [form, setForm] = useState(() => ({
    ...emptyForm,
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.addresses?.[0]?.address || '',
    date: earliestDate,
  }))
  const [saveThisAddress, setSaveThisAddress] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const maxDate = useMemo(() => toISODate(addDays(new Date(), 30)), [])
  const selectedPayment = paymentMethods.find((method) => method.id === form.payment)

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value })

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!isValidPhone(form.phone)) next.phone = 'Enter a valid South African number, e.g. 0821234567'
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email address'
    if (form.address.trim().length < 10) next.address = 'Enter your full delivery address'
    if (!form.date) next.date = 'Choose a delivery date'
    else if (form.date < earliestDate)
      next.date = openForToday
        ? 'Delivery date cannot be in the past'
        : `Orders placed after ${orderRules.cutoffLabel} will be delivered tomorrow.`
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) {
      toast.error('Please check the highlighted fields')
      return
    }
    setSubmitting(true)
    try {
      const order = await createOrder({
        userId: user?.uid || null,
        items,
        totals,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          instructions: form.instructions.trim(),
        },
        delivery: { date: form.date, slot: form.slot, window: orderRules.deliveryWindow },
        payment: { method: selectedPayment.id, label: selectedPayment.label },
      })

      if (saveThisAddress && isAuthenticated) {
        await saveAddress({ label: 'Home', address: form.address.trim() })
      }

      try {
        await sendOrderEmail(order)
        await sendOrderSms(order)
      } catch {
        toast('Order placed — confirmation email could not be sent', { icon: '✉️' })
      }

      clearCart()
      navigate('/order-confirmed', { state: { order } })
    } catch (error) {
      toast.error(error.message || 'Could not place your order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container-page section">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add a meal to the cart before checking out."
          action={
            <Button to="/menu" className="mt-2">
              Browse the menu
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-page section">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Checkout</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{message}</p>

      {!openForToday && (
        <div className="mt-6 flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            Orders placed after {orderRules.cutoffLabel} will be delivered tomorrow. The earliest delivery date
            has been set to <strong>{earliestDate}</strong>.
          </p>
        </div>
      )}

      <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <fieldset className="card p-6">
            <legend className="px-2 font-display text-lg font-bold">Your details</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="name">
                  Name
                </label>
                <input id="name" className="input" value={form.name} onChange={update('name')} autoComplete="name" />
                {errors.name && <p className="mt-1 text-xs font-semibold text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label className="label" htmlFor="phone">
                  Phone number
                </label>
                <input
                  id="phone"
                  className="input"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="0821234567"
                  autoComplete="tel"
                />
                {errors.phone && <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={update('email')}
                  autoComplete="email"
                />
                {errors.email && <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>}
              </div>
            </div>
          </fieldset>

          <fieldset className="card p-6">
            <legend className="px-2 font-display text-lg font-bold">Delivery</legend>

            {user?.addresses?.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {user.addresses.map((address) => (
                  <button
                    key={address.label}
                    type="button"
                    onClick={() => setForm({ ...form, address: address.address })}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-brand/10 hover:text-brand dark:bg-slate-800 dark:text-slate-200"
                  >
                    <MapPin className="h-3.5 w-3.5" /> {address.label}
                  </button>
                ))}
              </div>
            )}

            <div className="grid gap-4">
              <div>
                <label className="label" htmlFor="address">
                  Delivery address
                </label>
                <textarea
                  id="address"
                  className="input min-h-20"
                  value={form.address}
                  onChange={update('address')}
                  placeholder="Street, suburb, city and any gate or unit number"
                  autoComplete="street-address"
                />
                {errors.address && <p className="mt-1 text-xs font-semibold text-red-600">{errors.address}</p>}
              </div>

              <div>
                <label className="label" htmlFor="instructions">
                  Special instructions
                </label>
                <textarea
                  id="instructions"
                  className="input min-h-16"
                  value={form.instructions}
                  onChange={update('instructions')}
                  placeholder="No chilli, leave at reception, call on arrival…"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="date">
                    Delivery date
                  </label>
                  <input
                    id="date"
                    type="date"
                    className="input"
                    min={earliestDate}
                    max={maxDate}
                    value={form.date}
                    onChange={update('date')}
                  />
                  {errors.date && <p className="mt-1 text-xs font-semibold text-red-600">{errors.date}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="slot">
                    Preferred delivery time
                  </label>
                  <select id="slot" className="input" value={form.slot} onChange={update('slot')}>
                    {orderRules.deliverySlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {isAuthenticated && (
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={saveThisAddress}
                    onChange={(event) => setSaveThisAddress(event.target.checked)}
                    className="h-4 w-4 rounded accent-[#FF6B00]"
                  />
                  Save this address to my account
                </label>
              )}
            </div>
          </fieldset>

          <fieldset className="card p-6">
            <legend className="px-2 font-display text-lg font-bold">Payment method</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                    form.payment === method.id
                      ? 'border-brand bg-brand/5'
                      : 'border-slate-200 hover:border-brand/50 dark:border-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={form.payment === method.id}
                    onChange={update('payment')}
                    className="mt-1 h-4 w-4 accent-[#FF6B00]"
                  />
                  <span>
                    <span className="block text-sm font-bold">{method.label}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">{method.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="card p-6">
            <h2 className="font-display text-lg font-bold">Order summary</h2>
            <ul className="mt-4 space-y-4">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3">
                  <FoodImage src={item.image} alt={item.name} className="h-16 w-16 shrink-0 rounded-2xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">
                      {item.quantity} × {item.name}
                    </p>
                    {item.extras?.length > 0 && (
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        + {item.extras.map((extra) => extra.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-bold">{formatCurrency(lineItemTotal(item))}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Subtotal</dt>
                <dd className="font-semibold">{formatCurrency(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Delivery fee</dt>
                <dd className="font-semibold">
                  {totals.deliveryFee === 0 ? <Badge tone="green">Free</Badge> : formatCurrency(totals.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
                <dt className="font-display text-base font-bold">Grand total</dt>
                <dd className="font-display text-2xl font-extrabold text-brand">{formatCurrency(totals.total)}</dd>
              </div>
            </dl>

            <Button type="submit" size="lg" className="mt-6 w-full" disabled={submitting}>
              {submitting ? 'Placing order…' : `Place order • ${formatCurrency(totals.total)}`}
            </Button>
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
              You will receive an email and WhatsApp confirmation.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
