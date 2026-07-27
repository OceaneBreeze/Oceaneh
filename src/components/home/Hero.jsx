import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Star, Truck } from 'lucide-react'
import Button from '../ui/Button'
import FoodImage from '../ui/FoodImage'
import CountdownTimer from './CountdownTimer'
import { useOrderWindow } from '../../hooks/useOrderWindow'

export default function Hero() {
  const { openForToday, message } = useOrderWindow()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream to-white dark:from-slate-900 dark:to-slate-950">
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-forest/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-forest shadow-sm dark:bg-slate-800 dark:text-forest-100">
            <span className={`h-2 w-2 rounded-full ${openForToday ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {openForToday ? 'Taking orders for this morning' : 'Taking orders for tomorrow morning'}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Fresh Home Cooked Meals{' '}
            <span className="bg-gradient-to-r from-brand to-brand-700 bg-clip-text text-transparent">
              Delivered Every Morning
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
            Delicious affordable meals delivered between 9:00 AM and 10:00 AM.
          </p>

          <p className="mt-3 text-sm font-semibold text-brand">{message}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button to="/menu" size="lg">
              Order Now <ArrowRight className="h-5 w-5" />
            </Button>
            <Button to="/menu#daily-special" variant="outline" size="lg">
              See today&apos;s special
            </Button>
          </div>

          <div className="mt-8 max-w-sm">
            <CountdownTimer />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4 text-brand" /> Morning delivery
            </li>
            <li className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 text-brand" /> 4.9 average rating
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" /> Every meal R60
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <FoodImage
            src="/images/hero-main.jpg"
            alt="A generous South African platter of grilled chicken and beef"
            loading="eager"
            className="aspect-[4/5] w-full rounded-4xl shadow-soft sm:aspect-[4/4]"
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-2 w-48 rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-800 sm:left-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Every meal</p>
            <p className="font-display text-3xl font-extrabold text-brand">R60</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Pap or rice, chicken or beef</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65 }}
            className="absolute -top-4 right-2 rounded-3xl bg-forest p-4 text-white shadow-soft"
          >
            <p className="text-xs uppercase tracking-wide text-white/70">Delivered</p>
            <p className="font-display text-xl font-extrabold">9:00 – 10:00</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
