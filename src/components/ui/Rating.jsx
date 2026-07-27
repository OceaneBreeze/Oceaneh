import { Star } from 'lucide-react'

export default function Rating({ value = 0, count, size = 'sm', onChange, className = '' }) {
  const dimension = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4'
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value)
        const Icon = (
          <Star
            className={`${dimension} ${filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}
          />
        )
        return onChange ? (
          <button key={star} type="button" aria-label={`Rate ${star} stars`} onClick={() => onChange(star)}>
            {Icon}
          </button>
        ) : (
          <span key={star}>{Icon}</span>
        )
      })}
      {typeof count === 'number' && (
        <span className="ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          {value ? value.toFixed(1) : 'New'}
          {count ? ` (${count})` : ''}
        </span>
      )}
    </div>
  )
}
