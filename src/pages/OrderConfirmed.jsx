import { Link, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, MessageCircle, Receipt } from 'lucide-react'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { formatCurrency } from '../utils/format'
import { whatsappOrderLink } from '../services/notificationService'
import { orderRules } from '../config/site'
import { downloadReceipt } from '../services/receiptService'

export default function OrderConfirmed() {
  const { state } = useLocation()
  const order = state?.order

  if (!order) return <Navigate to="/menu" replace />

  return (
    <div className="container-page section">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20">
          <CheckCircle2 className="h-10 w-10" />
        </span>
        <h1 className="mt-6 font-display text-3xl font-extrabold sm:text-4xl">Order confirmed!</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Thank you {order.customer.name.split(' ')[0]}. Your order <strong>{order.orderNumber}</strong> is in the
          kitchen queue for {order.delivery.date}, delivered between {orderRules.deliveryWindow}.
        </p>

        <div className="card mt-8 p-6 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">Order summary</h2>
            <Badge tone="amber">{order.status}</Badge>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {order.items.map((item) => (
              <li key={item.key} className="flex justify-between gap-3">
                <span>
                  {item.quantity} × {item.name}
                  {item.extras?.length > 0 && (
                    <span className="text-slate-500"> (+ {item.extras.map((extra) => extra.name).join(', ')})</span>
                  )}
                </span>
                <span className="font-semibold">{formatCurrency((item.price + item.extras.reduce((sum, extra) => sum + extra.price, 0)) * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
            <span className="font-bold">Total paid via {order.payment.label}</span>
            <span className="font-display text-xl font-extrabold text-brand">
              {formatCurrency(order.totals.total)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={whatsappOrderLink(order)} target="_blank" rel="noreferrer" variant="secondary" size="lg">
            <MessageCircle className="h-5 w-5" /> Send WhatsApp confirmation
          </Button>
          <Button variant="outline" size="lg" onClick={() => downloadReceipt(order)}>
            <Receipt className="h-5 w-5" /> Download receipt
          </Button>
        </div>

        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Track your order in your{' '}
          <Link to="/dashboard" className="font-semibold text-brand hover:underline">
            customer dashboard
          </Link>
          .
        </p>
      </motion.div>
    </div>
  )
}
