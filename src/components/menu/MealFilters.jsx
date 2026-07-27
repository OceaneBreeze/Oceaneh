import { Search, SlidersHorizontal } from 'lucide-react'
import { mealFilters } from '../../data/meals'
import { formatCurrency } from '../../utils/format'

export default function MealFilters({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  priceCeiling,
  favoritesOnly,
  onFavoritesOnlyChange,
}) {
  return (
    <div className="card sticky top-20 z-20 space-y-5 p-5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <label className="sr-only" htmlFor="meal-search">
          Search meals
        </label>
        <input
          id="meal-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search meals, e.g. chicken"
          className="input pl-11"
        />
      </div>

      <div>
        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
        </p>
        <div className="flex flex-wrap gap-2">
          {mealFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => onCategoryChange(filter.id)}
              aria-pressed={category === filter.id}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === filter.id
                  ? 'bg-brand text-white shadow-glow'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="max-price" className="label">
          Max price: <span className="text-brand">{formatCurrency(maxPrice)}</span>
        </label>
        <input
          id="max-price"
          type="range"
          min={40}
          max={priceCeiling}
          step={5}
          value={maxPrice}
          onChange={(event) => onMaxPriceChange(Number(event.target.value))}
          className="w-full accent-[#FF6B00]"
        />
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
        <input
          type="checkbox"
          checked={favoritesOnly}
          onChange={(event) => onFavoritesOnlyChange(event.target.checked)}
          className="h-4 w-4 rounded border-slate-300 accent-[#FF6B00]"
        />
        Favourites only
      </label>
    </div>
  )
}
