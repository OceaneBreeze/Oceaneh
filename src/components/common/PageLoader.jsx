import { motion } from 'framer-motion'

/** Branded fallback shown while a route chunk is loading. */
export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="text-center">
        <motion.span
          animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-brand text-2xl text-white"
        >
          🍲
        </motion.span>
        <p className="mt-4 text-sm font-semibold text-slate-500 dark:text-slate-400">Dishing up…</p>
      </div>
    </div>
  )
}
