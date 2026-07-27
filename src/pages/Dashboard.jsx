import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Bell, Gift, MapPin, Package, Plus, Trash2 } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import Spinner from '../components/ui/Spinner'
import OrderCard from '../components/orders/OrderCard'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useCustomerOrders } from '../hooks/useOrders'
import { loyaltyTiers } from '../config/site'
import { pointsForOrders, nextTier, tierProgress, unlockedTiers } from '../utils/loyalty'
import { formatCurrency } from '../utils/format'
import { requestPushPermission } from '../services/notificationService'

export default function Dashboard() {
  const { user, saveAddress, removeAddress } = useAuth()
  const { orders, loading } = useCustomerOrders(user?.uid)
  const { replaceItems, openCart } = useCart()
  const [newAddress, setNewAddress] = useState({ label: '', address: '' })

  const points = useMemo(() => pointsForOrders(orders), [orders])
  const upcoming = nextTier(points)
  const totalSpent = orders.reduce((sum, order) => sum + (order.totals?.total || 0), 0)
  const activeOrder = orders.find((order) => !['Delivered', 'Cancelled'].includes(order.status))

  const onReorder = (order) => {
    replaceItems(order.items)
    openCart()
    toast.success('Previous order loaded into your cart')
  }

  const onAddAddress = async (event) => {
    event.preventDefault()
    if (!newAddress.label.trim() || newAddress.address.trim().length < 10) {
      toast.error('Add a label and full address')
      return
    }
    await saveAddress({ label: newAddress.label.trim(), address: newAddress.address.trim() })
    setNewAddress({ label: '', address: '' })
    toast.success('Address saved')
  }

  const onEnablePush = async () => {
    const result = await requestPushPermission()
    if (result === 'granted') toast.success('Push notifications enabled')
    else if (result === 'unsupported') toast.error('This browser does not support notifications')
    else toast('Notifications are blocked in your browser settings')
  }

  return (
    <div className="container-page section space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            Hi {user?.name?.split(' ')[0] || 'there'} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Track orders, manage addresses and cash in your loyalty rewards.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onEnablePush}>
            <Bell className="h-4 w-4" /> Enable updates
          </Button>
          <Button to="/menu">
            <Plus className="h-4 w-4" /> New order
          </Button>
        </div>
      </header>

      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Total orders', value: orders.length },
          { label: 'Total spent', value: formatCurrency(totalSpent) },
          { label: 'Loyalty points', value: points },
        ].map((stat) => (
          <div key={stat.label} className="card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {activeOrder && (
        <section className="card border-brand/40 p-6">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold">
            <Package className="h-5 w-5 text-brand" /> Current order
          </h2>
          <OrderCard order={activeOrder} onReorder={onReorder} />
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="mb-4 font-display text-xl font-bold">Order history</h2>
          {loading ? (
            <div className="card grid place-items-center p-10">
              <Spinner label="Loading your orders" />
            </div>
          ) : orders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No orders yet"
              description="Place your first order before 9:00 AM and it arrives between 9:00 AM and 10:00 AM."
              action={
                <Button to="/menu" className="mt-2">
                  Browse the menu
                </Button>
              }
            />
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} onReorder={onReorder} />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <Gift className="h-5 w-5 text-brand" /> Loyalty program
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              You earn 1 point for every order you place.
            </p>
            <div className="mt-4">
              <div className="flex items-end justify-between">
                <span className="font-display text-4xl font-extrabold text-brand">{points}</span>
                <span className="text-xs text-slate-500">
                  {upcoming ? `${upcoming.points - points} to ${upcoming.reward}` : 'All rewards unlocked'}
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${tierProgress(points)}%` }} />
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {loyaltyTiers.map((tier) => {
                const unlocked = unlockedTiers(points).includes(tier)
                return (
                  <li key={tier.points} className="flex items-center justify-between gap-3">
                    <span className={unlocked ? 'font-semibold' : 'text-slate-500'}>
                      {tier.points} points — {tier.reward}
                    </span>
                    {unlocked ? <Badge tone="green">Unlocked</Badge> : <Badge tone="slate">Locked</Badge>}
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold">
              <MapPin className="h-5 w-5 text-brand" /> Saved addresses
            </h2>
            <ul className="mt-4 space-y-3">
              {(user?.addresses || []).map((address) => (
                <li
                  key={address.label}
                  className="flex items-start justify-between gap-3 rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-800/70"
                >
                  <span>
                    <span className="block font-bold">{address.label}</span>
                    <span className="block text-slate-500 dark:text-slate-400">{address.address}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeAddress(address.label)}
                    aria-label={`Remove ${address.label}`}
                    className="rounded-full p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
              {(user?.addresses || []).length === 0 && (
                <li className="text-sm text-slate-500 dark:text-slate-400">No saved addresses yet.</li>
              )}
            </ul>

            <form onSubmit={onAddAddress} className="mt-4 space-y-3">
              <input
                className="input"
                placeholder="Label, e.g. Home or Office"
                value={newAddress.label}
                onChange={(event) => setNewAddress({ ...newAddress, label: event.target.value })}
                aria-label="Address label"
              />
              <textarea
                className="input min-h-16"
                placeholder="Street, suburb, city"
                value={newAddress.address}
                onChange={(event) => setNewAddress({ ...newAddress, address: event.target.value })}
                aria-label="Address"
              />
              <Button type="submit" variant="outline" className="w-full">
                <Plus className="h-4 w-4" /> Save address
              </Button>
            </form>
          </section>
        </div>
      </section>
    </div>
  )
}
