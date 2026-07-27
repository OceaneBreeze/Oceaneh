export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 2 })
    .format(Number(amount) || 0)
    .replace('ZAR', 'R')
    .replace(/\s+/g, ' ')
    .trim()

export const formatNumber = (value) => new Intl.NumberFormat('en-ZA').format(Number(value) || 0)

export const formatDate = (value) => {
  if (!value) return '—'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const formatDateTime = (value) => {
  if (!value) return '—'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('en-ZA', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

// Basic South African mobile validation: 0XXXXXXXXX or +27XXXXXXXXX
export const isValidPhone = (phone = '') => /^(\+?27|0)[6-8][0-9]{8}$/.test(phone.replace(/[\s-]/g, ''))

export const isValidEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const toE164 = (phone = '') => {
  const digits = phone.replace(/[^\d]/g, '')
  if (digits.startsWith('27')) return digits
  if (digits.startsWith('0')) return `27${digits.slice(1)}`
  return digits
}
