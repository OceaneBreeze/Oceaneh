import Rating from '../ui/Rating'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/content'
import { initials } from '../../utils/format'

function TestimonialCard({ item }) {
  return (
    <figure className="card w-[320px] shrink-0 p-6">
      <Rating value={item.rating} />
      <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        “{item.text}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/10 text-sm font-bold text-brand">
          {initials(item.name)}
        </span>
        <span>
          <span className="block text-sm font-bold">{item.name}</span>
          <span className="block text-xs text-slate-500 dark:text-slate-400">{item.suburb}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/** Infinite marquee of customer testimonials (pauses on hover). */
export default function Testimonials() {
  return (
    <section className="section overflow-hidden bg-slate-50 dark:bg-slate-900/50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Loved by our customers"
          title="Real reviews from real mornings"
          subtitle="Over 1 800 customers across Johannesburg start their day with Morning Meals."
        />
      </div>
      <div className="group relative mt-12">
        <div className="flex w-max gap-5 animate-marquee group-hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials].map((item, index) => (
            <TestimonialCard key={`${item.id}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
