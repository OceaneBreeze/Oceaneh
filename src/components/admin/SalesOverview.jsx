import { useMemo } from 'react'
import { formatCurrency, formatNumber } from '../../utils/format'

const withinDays = (order, days) => {
  const created = new Date(order.createdAt)
  const from = new Date()
  from.setDate(from.getDate() - days)
  return created >= from
}

const sum = (orders) =>
  orders.filter((order) => order.status !== 'Cancelled').reduce((total, order) => total + (order.totals?.total || 0), 0)

/** Daily / weekly / monthly revenue plus a lightweight 7-day bar chart. */
export default function SalesOverview({ orders }) {
  const metrics = useMemo(() => {
    const today = new Date().toDateString()
    const daily = orders.filter((order) => new Date(order.createdAt).toDateString() === today)
    return [
      { label: 'Sales today', value: formatCurrency(sum(daily)), sub: `${daily.length} orders` },
      {
        label: 'This week',
        value: formatCurrency(sum(orders.filter((order) => withinDays(order, 7)))),
        sub: `${orders.filter((order) => withinDays(order, 7)).length} orders`,
      },
      {
        label: 'This month',
        value: formatCurrency(sum(orders.filter((order) => withinDays(order, 30)))),
        sub: `${orders.filter((order) => withinDays(order, 30)).length} orders`,
      },
      {
        label: 'Unique customers',
        value: formatNumber(new Set(orders.map((order) => order.customer?.email)).size),
        sub: 'All time',
      },
    ]
  }, [orders])

  const chart = useMemo(() => {
    const days = Array.from({ length: 7 }).map((_, index) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - index))
      const total = sum(orders.filter((order) => new Date(order.createdAt).toDateString() === date.toDateString()))
      return { label: date.toLocaleDateString('en-ZA', { weekday: 'short' }), total }
    })
    const peak = Math.max(1, ...days.map((day) => day.total))
    return { days, peak }
  }, [orders])

  return (
    <section className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{metric.label}</p>
            <p className="mt-2 font-display text-2xl font-extrabold">{metric.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{metric.sub}</p>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="font-display text-lg font-bold">Last 7 days</h3>
        <div className="mt-6 flex h-40 items-end gap-3">
          {chart.days.map((day) => (
            <div key={day.label} className="flex h-full flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-xl bg-brand/80 transition-all"
                  style={{ height: `${Math.max(4, (day.total / chart.peak) * 100)}%` }}
                  title={formatCurrency(day.total)}
                />
              </div>
              <span className="text-[11px] font-semibold text-slate-500">{day.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
