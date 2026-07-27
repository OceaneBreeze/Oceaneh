import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../../services/notificationService'

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink('Hi Morning Meals! I would like to place an order.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Morning Meals on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/30"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </motion.a>
  )
}
