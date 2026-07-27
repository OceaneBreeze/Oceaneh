import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { faqs } from '../data/content'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <div className="container-page section">
      <SectionHeading
        eyebrow="FAQ"
        title="Everything you need to know"
        subtitle="Still unsure? Send us a WhatsApp and we will answer within minutes."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = open === index
          return (
            <div key={faq.q} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="font-display text-base font-bold sm:text-lg">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div className="mx-auto mt-10 max-w-3xl text-center">
        <Button to="/menu" size="lg">
          Order Now
        </Button>
      </div>
    </div>
  )
}
