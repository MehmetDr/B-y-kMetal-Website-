import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone } from 'lucide-react'

const WHATSAPP_NUMBER = '905XXXXXXXXX' // placeholder — gerçek numara buraya
const WHATSAPP_MESSAGE = 'Merhaba%2C%20hurda%20fiyat%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ─── WhatsApp SVG Icon ──────────────────────────────────────────────
   Lucide doesn't include brand icons in v1.x — we use an inline SVG
   so the recognisable WhatsApp logo always renders correctly.
──────────────────────────────────────────────────────────────────── */
function WhatsAppIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/* ─── Component ─────────────────────────────────────────────────────── */
export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false)

  return (
    /* Entrance: slides up from bottom-right on mount */
    <motion.div
      className="fixed bottom-8 right-8 z-50 flex items-center justify-end"
      initial={{ opacity: 0, y: 80, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* ── Tooltip label ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            key="tooltip"
            className="mr-3 px-3.5 py-2 rounded-xl
                       bg-[#111] border border-slate-200
                       font-body text-slate-900 text-sm font-medium
                       shadow-industrial whitespace-nowrap pointer-events-none"
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            Hızlı fiyat teklifi al 💬
          </motion.span>
        )}
      </AnimatePresence>

      {/* ── Button wrapper with ping rings ─────────────────────────────── */}
      <div className="relative">

        {/* Outer ping ring — slow pulse */}
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
          style={{ animationDuration: '2s' }}
          aria-hidden="true"
        />

        {/* Middle glow ring — slightly delayed */}
        <span
          className="absolute inset-[-4px] rounded-full bg-[#25D366] opacity-15 animate-ping"
          style={{ animationDuration: '2s', animationDelay: '0.4s' }}
          aria-hidden="true"
        />

        {/* ── Actual button ──────────────────────────────────────────────── */}
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="whatsapp-float-btn"
          aria-label="WhatsApp ile iletişime geç"
          title="WhatsApp'tan Ulaş"
          className="relative flex items-center justify-center w-16 h-16 rounded-full
                     bg-[#25D366] text-slate-900
                     shadow-[0_8px_32px_rgba(37,211,102,0.55)]
                     transition-shadow duration-300"
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          whileHover={{
            scale: 1.12,
            boxShadow: '0 12px 40px rgba(37,211,102,0.75)',
          }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <WhatsAppIcon className="w-8 h-8" />
        </motion.a>
      </div>
    </motion.div>
  )
}
