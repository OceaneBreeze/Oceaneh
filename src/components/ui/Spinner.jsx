export default function Spinner({ className = 'h-5 w-5', label }) {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <span
        className={`${className} animate-spin rounded-full border-2 border-brand/30 border-t-brand`}
        aria-hidden="true"
      />
      {label && <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>}
      <span className="sr-only">Loading</span>
    </span>
  )
}
