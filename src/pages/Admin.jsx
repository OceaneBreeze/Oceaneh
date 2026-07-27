import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Download, Pencil, Plus, RefreshCw, Trash2, UtensilsCrossed } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge, { statusTone } from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'
import FoodImage from '../components/ui/FoodImage'
import MealForm from '../components/admin/MealForm'
import SalesOverview from '../components/admin/SalesOverview'
import { useMeals } from '../hooks/useMeals'
import { useAllOrders } from '../hooks/useOrders'
import { deleteMeal, seedMenu } from '../services/mealService'
import { updateOrderStatus } from '../services/orderService'
import { downloadCsv, ordersToRows } from '../services/exportService'
import { pushNotify } from '../services/notificationService'
import { orderStatuses } from '../config/site'
import { formatCurrency, formatDateTime } from '../utils/format'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Orders' },
  { id: 'meals', label: 'Meals' },
  { id: 'customers', label: 'Customers' },
]

export default function Admin() {
  const { meals, loading: mealsLoading } = useMeals()
  const { orders, loading: ordersLoading } = useAllOrders()
  const [tab, setTab] = useState('overview')
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = useMemo(
    () => (statusFilter === 'all' ? orders : orders.filter((order) => order.status === statusFilter)),
    [orders, statusFilter],
  )

  const customers = useMemo(() => {
    const map = new Map()
    orders.forEach((order) => {
      const key = order.customer?.email || order.customer?.phone
      if (!key) return
      const existing = map.get(key) || { ...order.customer, orders: 0, spent: 0, last: order.createdAt }
      existing.orders += 1
      existing.spent += order.totals?.total || 0
      existing.last = existing.last > order.createdAt ? existing.last : order.createdAt
      map.set(key, existing)
    })
    return [...map.values()].sort((a, b) => b.spent - a.spent)
  }, [orders])

  const onStatusChange = async (order, status) => {
    try {
      await updateOrderStatus(order, status)
      pushNotify(`Order ${order.orderNumber}`, `Status updated to ${status}`)
      toast.success(`${order.orderNumber} → ${status}`)
    } catch (error) {
      toast.error(error.message || 'Could not update the order')
    }
  }

  const onDeleteMeal = async (meal) => {
    if (!window.confirm(`Delete ${meal.name} from the menu?`)) return
    await deleteMeal(meal.id)
    toast.success(`${meal.name} deleted`)
  }

  return (
    <div className="container-page section space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Admin dashboard</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Manage the menu, orders and daily sales for Morning Meals.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => downloadCsv(`morning-meals-orders-${new Date().toISOString().slice(0, 10)}.csv`, ordersToRows(orders))}
            disabled={orders.length === 0}
          >
            <Download className="h-4 w-4" /> Export orders
          </Button>
          <Button
            variant="outline"
            onClick={async () => {
              await seedMenu()
              toast.success('Menu reset to the standard four meals')
            }}
          >
            <RefreshCw className="h-4 w-4" /> Reset menu
          </Button>
          <Button
            onClick={() => {
              setEditing(null)
              setFormOpen(true)
            }}
          >
            <Plus className="h-4 w-4" /> Add meal
          </Button>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2" aria-label="Admin sections">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-current={tab === item.id}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              tab === item.id
                ? 'bg-brand text-white shadow-glow'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === 'overview' && <SalesOverview orders={orders} />}

      {tab === 'orders' && (
        <section className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['all', ...orderStatuses].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  statusFilter === status
                    ? 'bg-forest text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {status === 'all' ? 'All orders' : status}
              </button>
            ))}
          </div>

          {ordersLoading ? (
            <div className="card grid place-items-center p-10">
              <Spinner label="Loading orders" />
            </div>
          ) : filteredOrders.length === 0 ? (
            <EmptyState title="No orders here yet" description="Orders will appear in real time as customers check out." />
          ) : (
            <div className="card overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm">
                <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60">
                  <tr>
                    <th className="px-5 py-4">Order</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Items</th>
                    <th className="px-5 py-4">Delivery</th>
                    <th className="px-5 py-4">Total</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-t border-slate-200 dark:border-slate-800">
                      <td className="px-5 py-4">
                        <span className="block font-bold">{order.orderNumber}</span>
                        <span className="text-xs text-slate-500">{formatDateTime(order.createdAt)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="block font-semibold">{order.customer?.name}</span>
                        <span className="text-xs text-slate-500">{order.customer?.phone}</span>
                      </td>
                      <td className="max-w-[240px] px-5 py-4 text-xs text-slate-600 dark:text-slate-300">
                        {order.items?.map((item) => `${item.quantity}× ${item.name}`).join(', ')}
                      </td>
                      <td className="px-5 py-4 text-xs">
                        <span className="block">{order.delivery?.date}</span>
                        <span className="text-slate-500">{order.delivery?.slot}</span>
                      </td>
                      <td className="px-5 py-4 font-bold text-brand">{formatCurrency(order.totals?.total)}</td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-2">
                          <Badge tone={statusTone(order.status)}>{order.status}</Badge>
                          <label className="sr-only" htmlFor={`status-${order.id}`}>
                            Change status for {order.orderNumber}
                          </label>
                          <select
                            id={`status-${order.id}`}
                            className="input py-1.5 text-xs"
                            value={order.status}
                            onChange={(event) => onStatusChange(order, event.target.value)}
                          >
                            {orderStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'meals' && (
        <section>
          {mealsLoading ? (
            <div className="card grid place-items-center p-10">
              <Spinner label="Loading menu" />
            </div>
          ) : meals.length === 0 ? (
            <EmptyState
              icon={UtensilsCrossed}
              title="The menu is empty"
              description="Add your first meal or reset the menu to the standard four meals."
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {meals.map((meal) => (
                <article key={meal.id} className="card flex gap-4 p-4">
                  <FoodImage src={meal.image} alt={meal.name} className="h-24 w-24 shrink-0 rounded-2xl" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-bold">{meal.name}</h3>
                      <span className="font-bold text-brand">{formatCurrency(meal.price)}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{meal.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(meal.categories || []).map((category) => (
                        <Badge key={category} tone="slate">
                          {category}
                        </Badge>
                      ))}
                      {meal.available === false && <Badge tone="red">Sold out</Badge>}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditing(meal)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => onDeleteMeal(meal)}>
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {tab === 'customers' && (
        <section className="card overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800/60">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Spent</th>
                <th className="px-5 py-4">Last order</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.email} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-5 py-4 font-semibold">{customer.name}</td>
                  <td className="px-5 py-4 text-xs">
                    <span className="block">{customer.email}</span>
                    <span className="text-slate-500">{customer.phone}</span>
                  </td>
                  <td className="px-5 py-4">{customer.orders}</td>
                  <td className="px-5 py-4 font-bold text-brand">{formatCurrency(customer.spent)}</td>
                  <td className="px-5 py-4 text-xs">{formatDateTime(customer.last)}</td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    No customers yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      )}

      <MealForm open={formOpen} meal={editing} onClose={() => setFormOpen(false)} />
    </div>
  )
}
