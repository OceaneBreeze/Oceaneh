import { Check } from 'lucide-react'
import { extras as allExtras } from '../../data/meals'
import { formatCurrency } from '../../utils/format'

export default function ExtrasSelector({ selected = [], onToggle }) {
  return (
    <fieldset>
      <legend className="label">Add extras</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {allExtras.map((extra) => {
          const isSelected = selected.some((item) => item.id === extra.id)
          return (
            <button
              key={extra.id}
              type="button"
              onClick={() => onToggle(extra)}
              aria-pressed={isSelected}
              className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                isSelected
                  ? 'border-brand bg-brand/5 text-slate-900 dark:text-white'
                  : 'border-slate-200 hover:border-brand/60 dark:border-slate-700'
              }`}
            >
              <span className="flex items-center gap-2 font-medium">
                <span aria-hidden="true">{extra.emoji}</span>
                {extra.name}
              </span>
              <span className="flex items-center gap-2 font-bold text-brand">
                +{formatCurrency(extra.price)}
                {isSelected && <Check className="h-4 w-4" />}
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
