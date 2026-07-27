import { RotateCcw, Receipt } from 'lucide-react'
import Badge, { statusTone } from '../ui/Badge'
import Button from '../ui/Button'
import OrderTracker from './OrderTracker'
import { formatCurrency, formatDateTime } from '../../utils/format'
import { downloadReceipt } from '../../services/receiptService'

export default function OrderCard({ order, onReorder }) {
  return (
    <article className="card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold">{order.orderNumber}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Placed {formatDateTime(order.createdAt)} • Delivery {order.delivery?.date} ({order.delivery?.slot})
          </p>
        </div>
        <Badge tone={statusTone(order.status)}>{order.status}</Badge>
      </div>

      <div className="mt-5">
        <OrderTracker status={order.status} />
      </div>

      <ul className="mt-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
        {order.items.map((item) => (
          <li key={item.key}>
            {item.quantity} × {item.name}
            {item.extras?.length > 0 && (
              <span className="text-slate-400"> (+ {item.extras.map((extra) => extra.name).join(', ')})</span>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <span className="font-display text-lg font-extrabold text-brand">
          {formatCurrency(order.totals?.total)}
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => downloadReceipt(order)}>
            <Receipt className="h-4 w-4" /> Receipt
          </Button>
          <Button size="sm" onClick={() => onReorder(order)}>
            <RotateCcw className="h-4 w-4" /> Reorder
          </Button>
        </div>
      </div>
    </article>
  )
}
