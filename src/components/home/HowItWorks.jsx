import { motion } from 'framer-motion'
import { ClipboardList, CookingPot, Truck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { orderRules } from '../../config/site'

const steps = [
  {
    icon: ClipboardList,
    title: 'Order before 9:00 AM',
    description: 'Pick your meal, add extras and check out in under a minute.',
  },
  {
    icon: CookingPot,
    title: 'We cook fresh',
    description: 'Every meal is cooked the same morning — never reheated, never frozen.',
  },
  {
    icon: Truck,
    title: `Delivered ${orderRules.deliveryWindow}`,
    description: 'Our drivers bring your meal warm to your door or office reception.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading eyebrow="How it works" title="Three steps to a warm morning meal" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="card p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                <step.icon className="h-6 w-6" />
              </span>
              <p className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-400">
                Step {index + 1}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
