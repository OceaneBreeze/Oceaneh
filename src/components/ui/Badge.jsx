const tones = {
  brand: 'bg-brand/10 text-brand-700 dark:bg-brand/20 dark:text-brand-200',
  forest: 'bg-forest/10 text-forest dark:bg-forest/25 dark:text-forest-100',
  slate: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200',
  green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
  blue: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200',
  red: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-200',
}

export default function Badge({ tone = 'brand', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export const statusTone = (status) =>
  ({
    Pending: 'amber',
    Preparing: 'blue',
    'Out for Delivery': 'brand',
    Delivered: 'green',
    Cancelled: 'red',
  })[status] || 'slate'
