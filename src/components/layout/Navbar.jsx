import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap, Phone, Mail, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Ana Sayfa',   to: '/' },
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Hizmetler',  to: '/hizmetler' },
  { label: 'Kablo Kırma', to: '/kablo-kirma' },
  { label: 'İletişim',   to: '/iletisim' },
]

const WHATSAPP_NUMBER = '905XXXXXXXXX' // placeholder — gerçek numara buraya

export default function Navbar() {
  const [isOpen, setIsOpen]       = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const location                  = useLocation()

  // Scroll detection — navbar background changes
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const isActive = (to) => location.pathname === to

  return (
    <>
      <header
        id="main-navbar"
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white'
        }`}
      >
        {/* ── Top Bar ────────────────────────────── */}
        <div className="hidden lg:flex items-center justify-between bg-primary-blue text-white py-2 px-8 text-sm font-body">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 hover:text-blue-200 transition-colors cursor-pointer">
              <Phone className="w-4 h-4" />
              <span>+90 555 123 4567</span>
            </div>
            <div className="flex items-center gap-2 hover:text-blue-200 transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
              <span>info@biyikmetal.com</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>İstanbul, Türkiye</span>
          </div>
        </div>

        <div className={`container-custom max-w-8xl transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
          <nav className="flex items-center justify-between">

            {/* ── Logo ──────────────────────────────── */}
            <Link
              to="/"
              id="navbar-logo"
              className="flex items-center gap-3 group"
              aria-label="Bıyık Metal Hurdacılık Ana Sayfa"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-blue shadow-glow-blue-sm group-hover:shadow-glow-blue transition-all duration-300">
                <Zap className="w-5 h-5 text-slate-900" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-2xl text-slate-900 tracking-wider leading-none">
                  BIYIK METAL
                </span>
                <span className="font-body text-[10px] text-slate-500 tracking-[0.2em] uppercase">
                  Hurdacılık
                </span>
              </div>
            </Link>

            {/* ── Desktop Links ─────────────────────── */}
            <ul className="hidden lg:flex items-center gap-8" role="menubar">
              {NAV_LINKS.map((link) => (
                <li key={link.to} role="none">
                  <Link
                    to={link.to}
                    role="menuitem"
                    id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-').replace(/[İÇŞĞÜÖıçşğüö]/g, c =>
                      ({ İ:'i', Ç:'c', Ş:'s', Ğ:'g', Ü:'u', Ö:'o', ı:'i', ç:'c', ş:'s', ğ:'g', ü:'u', ö:'o' })[c] || c)}`}
                    className={`nav-link ${isActive(link.to) ? 'nav-link-active text-slate-900' : ''}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* ── Desktop CTA ───────────────────────── */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                id="navbar-whatsapp-cta"
                className="btn-primary text-sm px-5 py-2.5"
              >
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            {/* ── Mobile Hamburger ──────────────────── */}
            <button
              id="navbar-mobile-toggle"
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-metal-400 transition-all duration-300"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </header>

      {/* ── Mobile Drawer ──────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-menu-backdrop"
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              id="mobile-menu-drawer"
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] glass-darker border-l border-slate-200 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col h-full p-6">
                {/* Drawer header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-blue">
                      <Zap className="w-4 h-4 text-slate-900" />
                    </div>
                    <span className="font-heading text-xl text-slate-900 tracking-wider">BIYIK METAL</span>
                  </div>
                  <button
                    id="mobile-menu-close"
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 transition-colors"
                    onClick={() => setIsOpen(false)}
                    aria-label="Menüyü Kapat"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer links */}
                <nav className="flex-1">
                  <ul className="space-y-1">
                    {NAV_LINKS.map((link, i) => (
                      <motion.li
                        key={link.to}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.3 }}
                      >
                        <Link
                          to={link.to}
                          id={`mobile-nav-${i}`}
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-body font-medium text-base transition-all duration-200 ${
                            isActive(link.to)
                              ? 'bg-primary-blue/15 text-primary-blue border border-primary-blue/30'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary-blue shrink-0" />
                          {link.label}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* Drawer CTA */}
                <div className="mt-6 pt-6 border-t border-slate-200 space-y-3">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="mobile-whatsapp-cta"
                    className="btn-primary w-full justify-center"
                  >
                    <Phone className="w-4 h-4" />
                    WhatsApp'tan Ulaş
                  </a>
                  <p className="text-slate-400 text-xs text-center font-body">
                    Pazartesi – Cumartesi, 08:00 – 18:00
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
