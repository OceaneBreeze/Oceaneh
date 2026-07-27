import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats } from '../../data/content'
import { formatNumber } from '../../utils/format'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    const duration = 1200
    const start = performance.now()
    let frame
    const tick = (time) => {
      const progress = Math.min(1, (time - start) / duration)
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-4xl font-extrabold text-white sm:text-5xl">
      {formatNumber(display)}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="section bg-forest">
      <div className="container-page grid gap-8 sm:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-3xl bg-white/10 p-8 text-center backdrop-blur"
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/70">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
