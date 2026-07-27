import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '../ui/SocialIcons'
import { orderRules, site } from '../../config/site'
import NewsletterForm from '../home/NewsletterForm'

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-lg font-black text-white">
              M
            </span>
            <span className="font-display text-lg font-extrabold">Morning Meals</span>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Fresh home cooked meals delivered every morning between {orderRules.deliveryWindow}. Every meal R60.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.socials.facebook}
              aria-label="Facebook"
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-brand dark:bg-slate-800 dark:text-slate-300"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.socials.instagram}
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-brand dark:bg-slate-800 dark:text-slate-300"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.socials.tiktok}
              aria-label="TikTok"
              className="grid h-9 w-9 place-items-center rounded-full bg-white text-slate-600 shadow-sm transition hover:text-brand dark:bg-slate-800 dark:text-slate-300"
            >
              <TikTokIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">Explore</h3>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {[
              { to: '/menu', label: 'Menu' },
              { to: '/reviews', label: 'Reviews' },
              { to: '/faq', label: 'FAQ' },
              { to: '/contact', label: 'Contact' },
              { to: '/dashboard', label: 'My orders' },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-brand" />
              <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-brand" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-brand" />
              <span>{site.address}</span>
            </li>
          </ul>
          <ul className="mt-5 space-y-1 text-xs text-slate-500 dark:text-slate-400">
            {site.operatingHours.map((entry) => (
              <li key={entry.day}>
                <strong className="font-semibold text-slate-600 dark:text-slate-300">{entry.day}:</strong>{' '}
                {entry.hours}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">Newsletter</h3>
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Daily specials and menu updates, straight to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-slate-200 py-6 dark:border-slate-800">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Morning Meals. All rights reserved.</p>
          <p>
            Orders close at {orderRules.cutoffLabel} • Deliveries {orderRules.deliveryWindow}
          </p>
        </div>
      </div>
    </footer>
  )
}
