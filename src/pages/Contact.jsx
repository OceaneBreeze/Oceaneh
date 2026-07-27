import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '../components/ui/SocialIcons'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { site, orderRules } from '../config/site'
import { whatsappLink } from '../services/notificationService'
import NewsletterForm from '../components/home/NewsletterForm'

export default function Contact() {
  const channels = [
    { icon: Phone, label: 'Call us', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', value: `+${site.whatsappNumber}`, href: whatsappLink('Hi Morning Meals!') },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Kitchen', value: site.address, href: `https://maps.google.com/?q=${encodeURIComponent(site.address)}` },
  ]

  return (
    <div className="container-page section">
      <SectionHeading
        align="left"
        eyebrow="Contact"
        title="We are a WhatsApp away"
        subtitle={`Orders close at ${orderRules.cutoffLabel} and deliveries run ${orderRules.deliveryWindow}.`}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="card flex items-center gap-4 p-5 transition hover:border-brand"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
                <channel.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  {channel.label}
                </span>
                <span className="block truncate font-semibold">{channel.value}</span>
              </span>
            </a>
          ))}

          <div className="card p-6">
            <h3 className="font-display text-lg font-bold">Operating hours</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {site.operatingHours.map((entry) => (
                <li key={entry.day} className="flex justify-between gap-4">
                  <span className="text-slate-600 dark:text-slate-300">{entry.day}</span>
                  <span className="font-semibold">{entry.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h3 className="font-display text-lg font-bold">Follow us</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button href={site.socials.facebook} variant="outline" size="sm">
                <FacebookIcon /> Facebook
              </Button>
              <Button href={site.socials.instagram} variant="outline" size="sm">
                <InstagramIcon /> Instagram
              </Button>
              <Button href={site.socials.tiktok} variant="outline" size="sm">
                <TikTokIcon /> TikTok
              </Button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-display text-lg font-bold">Newsletter</h3>
            <p className="mb-4 mt-1 text-sm text-slate-500 dark:text-slate-400">
              Get the daily special before ordering closes.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="card overflow-hidden">
          <iframe
            title="Morning Meals delivery area"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
            className="h-full min-h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}
