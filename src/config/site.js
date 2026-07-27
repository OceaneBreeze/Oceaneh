// Central business configuration. Everything editable in one place so the site
// can be re-branded or extended (multiple branches, new payment methods) later.
const env = import.meta.env

export const site = {
  name: 'Morning Meals',
  tagline: 'Fresh Home Cooked Meals Delivered Every Morning',
  description: 'Delicious affordable meals delivered between 9:00 AM and 10:00 AM.',
  phone: env.VITE_BUSINESS_PHONE || '+27 81 234 5678',
  email: env.VITE_BUSINESS_EMAIL || 'orders@morningmeals.co.za',
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '27812345678',
  address: '12 Mandela Street, Soweto, Johannesburg, 1804',
  mapsQuery: 'Soweto, Johannesburg, South Africa',
  socials: {
    facebook: 'https://facebook.com/morningmeals',
    instagram: 'https://instagram.com/morningmeals',
    tiktok: 'https://tiktok.com/@morningmeals',
  },
  operatingHours: [
    { day: 'Monday – Friday', hours: '06:00 – 10:00' },
    { day: 'Saturday', hours: '07:00 – 10:00' },
    { day: 'Sunday', hours: 'Pre-orders only' },
  ],
}

export const orderRules = {
  // Orders must be placed before this hour (24h clock) for same-day delivery.
  cutoffHour: 9,
  cutoffLabel: '9:00 AM',
  deliveryWindow: '9:00 AM – 10:00 AM',
  deliverySlots: ['9:00 AM – 9:30 AM', '9:30 AM – 10:00 AM'],
  deliveryFee: 15,
  freeDeliveryThreshold: 240,
}

export const paymentMethods = [
  { id: 'cash', label: 'Cash on delivery', hint: 'Pay the driver when your meal arrives' },
  { id: 'card', label: 'Card on delivery', hint: 'Tap or swipe on our mobile card machine' },
  { id: 'eft', label: 'EFT / Bank transfer', hint: 'Banking details are emailed with your order' },
  { id: 'payfast', label: 'PayFast', hint: 'Secure online checkout (coming soon)' },
  { id: 'yoco', label: 'Yoco', hint: 'Secure online checkout (coming soon)' },
  { id: 'ozow', label: 'Ozow', hint: 'Instant EFT (coming soon)' },
]

export const orderStatuses = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

export const loyaltyTiers = [
  { points: 10, reward: 'Free Drink' },
  { points: 25, reward: 'R20 Discount' },
  { points: 50, reward: 'Free Meal' },
]

export const adminEmails = (env.VITE_ADMIN_EMAILS || 'admin@morningmeals.co.za')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean)
