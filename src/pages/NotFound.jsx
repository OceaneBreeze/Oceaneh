import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="container-page section grid place-items-center text-center">
      <div>
        <p className="font-display text-7xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold">This page is off the menu</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          The page you are looking for does not exist, but breakfast still does.
        </p>
        <Button to="/menu" size="lg" className="mt-8">
          Browse the menu
        </Button>
      </div>
    </div>
  )
}
