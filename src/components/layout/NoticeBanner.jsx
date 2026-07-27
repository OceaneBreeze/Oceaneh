import { Truck } from 'lucide-react'
import { orderRules } from '../../config/site'

/** Site-wide morning delivery notice — displayed on every page. */
export default function NoticeBanner() {
  return (
    <div className="bg-forest text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-xs font-medium sm:text-sm">
        <span className="inline-flex items-center gap-1.5 font-bold">
          <Truck className="h-4 w-4" aria-hidden="true" /> Morning Deliveries Only
        </span>
        <span className="hidden text-white/40 sm:inline">•</span>
        <span>
          Orders must be placed before <strong>{orderRules.cutoffLabel}</strong>
        </span>
        <span className="hidden text-white/40 sm:inline">•</span>
        <span>
          Deliveries between <strong>{orderRules.deliveryWindow}</strong>
        </span>
        <span className="hidden text-white/40 sm:inline">•</span>
        <span className="text-white/80">Late orders are delivered the next day</span>
      </div>
    </div>
  )
}
