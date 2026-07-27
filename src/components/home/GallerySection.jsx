import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import FoodImage from '../ui/FoodImage'
import Modal from '../ui/Modal'
import { gallery } from '../../data/content'

export default function GallerySection() {
  const [active, setActive] = useState(null)

  return (
    <section className="section bg-slate-50 dark:bg-slate-900/50">
      <div className="container-page">
        <SectionHeading eyebrow="From our kitchen" title="Straight off the stove this morning" />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((src, index) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setActive(src)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-3xl"
              aria-label={`View kitchen photo ${index + 1}`}
            >
              <FoodImage
                src={src}
                alt={`Morning Meals kitchen photo ${index + 1}`}
                className="aspect-square"
                imgClassName="transition duration-500 group-hover:scale-110"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <Modal open={Boolean(active)} onClose={() => setActive(null)} title="Morning Meals gallery" maxWidth="max-w-3xl">
        {active && <FoodImage src={active} alt="Selected gallery photo" className="aspect-video rounded-2xl" />}
      </Modal>
    </section>
  )
}
