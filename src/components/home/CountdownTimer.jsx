import { Clock } from 'lucide-react'
import { useOrderWindow } from '../../hooks/useOrderWindow'

const pad = (value) => String(value).padStart(2, '0')

/** Live countdown to the 9:00 AM ordering cut-off. */
export default function CountdownTimer({ compact = false }) {
  const { countdown, openForToday, cutoffLabel } = useOrderWindow()
  const units = [
    { label: 'Hours', value: pad(countdown.hours) },
    { label: 'Min', value: pad(countdown.minutes) },
    { label: 'Sec', value: pad(countdown.seconds) },
  ]

  return (
    <div
      className={`flex items-center gap-3 rounded-3xl border border-slate-200 bg-white/80 p-4 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 ${
        compact ? '' : 'shadow-soft'
      }`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
        <Clock className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {openForToday ? `Ordering closes at ${cutoffLabel}` : `Next delivery closes at ${cutoffLabel}`}
        </p>
        <div className="mt-1 flex items-end gap-2" aria-live="off">
          {units.map((unit) => (
            <div key={unit.label} className="flex items-baseline gap-1">
              <span className="font-display text-2xl font-extrabold tabular-nums text-slate-900 dark:text-white">
                {unit.value}
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-400">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
