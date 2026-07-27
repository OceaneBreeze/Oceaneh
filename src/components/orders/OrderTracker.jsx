import { Check } from 'lucide-react'
import { orderStatuses } from '../../config/site'

const flow = orderStatuses.filter((status) => status !== 'Cancelled')

/** Horizontal progress tracker for a live order. */
export default function OrderTracker({ status }) {
  if (status === 'Cancelled') {
    return (
      <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:bg-red-500/10 dark:text-red-200">
        This order was cancelled. Please contact us if this looks wrong.
      </p>
    )
  }

  const currentIndex = flow.indexOf(status)

  return (
    <ol className="flex items-center gap-2" aria-label="Order progress">
      {flow.map((step, index) => {
        const done = index <= currentIndex
        return (
          <li key={step} className="flex flex-1 items-center gap-2">
            <span
              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold transition ${
                done ? 'bg-brand text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-800'
              }`}
            >
              {done ? <Check className="h-4 w-4" /> : index + 1}
            </span>
            <span className="hidden text-xs font-semibold text-slate-600 sm:inline dark:text-slate-300">{step}</span>
            {index < flow.length - 1 && (
              <span
                className={`h-1 flex-1 rounded-full ${index < currentIndex ? 'bg-brand' : 'bg-slate-200 dark:bg-slate-800'}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
