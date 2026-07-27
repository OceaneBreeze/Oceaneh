export default function MealSkeleton() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="space-y-3 p-6">
        <div className="skeleton h-5 w-2/3 rounded-full" />
        <div className="skeleton h-4 w-full rounded-full" />
        <div className="skeleton h-4 w-4/5 rounded-full" />
        <div className="skeleton h-11 w-full rounded-full" />
      </div>
    </div>
  )
}
