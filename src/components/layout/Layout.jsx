import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import NoticeBanner from './NoticeBanner'
import FloatingWhatsApp from './FloatingWhatsApp'
import ScrollToTop from './ScrollToTop'
import CartDrawer from '../cart/CartDrawer'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <NoticeBanner />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />
    </div>
  )
}
