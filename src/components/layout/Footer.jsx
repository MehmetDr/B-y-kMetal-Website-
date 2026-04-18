import { Link } from 'react-router-dom'
import {
  Zap, Phone, Mail, MapPin, Clock,
  Recycle, ArrowRight
} from 'lucide-react'

const FOOTER_LINKS = {
  hizmetler: [
    { label: 'Kablo Kırma',    to: '/kablo-kirma' },
    { label: 'Hurda Alım',     to: '/hizmetler#hurda-alim' },
    { label: 'Bakır İşleme',   to: '/hizmetler#bakir' },
    { label: 'Demir Hurda',    to: '/hizmetler#demir' },
    { label: 'Alüminyum Alım', to: '/hizmetler#aluminyum' },
    { label: 'Kurumsal',       to: '/hizmetler#kurumsal' },
  ],
  sirket: [
    { label: 'Hakkımızda',  to: '/hakkimizda' },
    { label: 'Hizmetler',   to: '/hizmetler' },
    { label: 'İletişim',    to: '/iletisim' },
  ],
}

const CONTACT_INFO = [
  { icon: Phone,   text: '+90 5XX XXX XX XX',     href: 'tel:+905XXXXXXXXX' },
  { icon: Mail,    text: 'info@biyikmetal.com',    href: 'mailto:info@biyikmetal.com' },
  { icon: MapPin,  text: 'İstanbul, Türkiye',      href: '#' },
  { icon: Clock,   text: 'Pzt – Cmt: 08:00–18:00', href: null },
]

const SOCIAL_LINKS = [
  { label: 'Facebook',  abbr: 'f',  href: '#' },
  { label: 'Instagram', abbr: 'in', href: '#' },
  { label: 'YouTube',   abbr: '▶',  href: '#' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="main-footer" className="bg-industrial-950 border-t border-industrial-700 metal-texture">

      {/* ── CTA Banner ───────────────────────────── */}
      <div className="bg-gradient-orange">
        <div className="container-custom py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h2 className="font-heading text-display-md text-white">
                Hurda Değerlendirmesi İçin Hemen Ulaşın
              </h2>
              <p className="font-body text-orange-100 mt-1 text-base">
                Ücretsiz keşif ve anlık fiyat teklifi alın.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="https://wa.me/905XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-whatsapp-cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5
                           bg-white text-accent-orange-600 font-body font-bold text-base rounded-xl
                           shadow-industrial transition-all duration-300
                           hover:bg-orange-50 hover:scale-105 hover:shadow-industrial-lg active:scale-95"
              >
                <Phone className="w-5 h-5" />
                WhatsApp'tan Yaz
              </a>
              <Link
                to="/iletisim"
                id="footer-contact-link"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5
                           border-2 border-white text-white font-body font-semibold text-base rounded-xl
                           transition-all duration-300 hover:bg-white/10 active:scale-95"
              >
                Formu Doldur
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Footer Content ───────────────────── */}
      <div className="container-custom section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" id="footer-logo" className="flex items-center gap-3 group mb-5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-orange shadow-glow-orange-sm group-hover:shadow-glow-orange transition-all duration-300">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-2xl text-white tracking-wider">BIYIK METAL</span>
                <span className="font-body text-[10px] text-metal-500 tracking-[0.2em] uppercase">Hurdacılık</span>
              </div>
            </Link>
            <p className="font-body text-metal-500 text-sm leading-relaxed mb-6">
              10 yılı aşkın deneyimimizle güvenilir hurda alım, kablo kırma ve çevre dostu geri dönüşüm hizmetleri sunuyoruz.
            </p>

            {/* Eco badge */}
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-accent-green/10 border border-accent-green/20">
              <Recycle className="w-4 h-4 text-accent-green" />
              <span className="font-body text-accent-green text-xs font-semibold">%100 Çevre Dostu Geri Dönüşüm</span>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map(({ abbr, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  id={`footer-social-${label.toLowerCase()}`}
                  title={label}
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-industrial-600
                             text-metal-400 text-xs font-heading tracking-wider
                             transition-all duration-300 hover:border-accent-orange hover:text-accent-orange hover:bg-accent-orange/10"
                >
                  {abbr}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Hizmetler */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-5 uppercase">
              Hizmetlerimiz
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.hizmetler.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    id={`footer-link-${label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex items-center gap-2 font-body text-metal-500 text-sm
                               transition-all duration-200 hover:text-accent-orange group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-industrial-600 group-hover:text-accent-orange transition-colors duration-200 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Şirket */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-5 uppercase">
              Şirket
            </h3>
            <ul className="space-y-3 mb-8">
              {FOOTER_LINKS.sirket.map(({ label, to }) => (
                <li key={label}>
                  <Link
                    to={to}
                    id={`footer-company-${label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="flex items-center gap-2 font-body text-metal-500 text-sm
                               transition-all duration-200 hover:text-accent-orange group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-industrial-600 group-hover:text-accent-orange transition-colors duration-200 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mini stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { n: '10+', l: 'Yıl' },
                { n: '500t', l: 'İşlendi' },
                { n: '1200+', l: 'Müşteri' },
                { n: '%98', l: 'Memnuniyet' },
              ].map(({ n, l }) => (
                <div key={l} className="text-center bg-industrial-800/60 border border-industrial-700 rounded-xl py-3">
                  <p className="font-heading text-xl text-accent-orange">{n}</p>
                  <p className="font-body text-metal-500 text-xs mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: İletişim */}
          <div>
            <h3 className="font-heading text-xl text-white tracking-wider mb-5 uppercase">
              İletişim
            </h3>
            <ul className="space-y-4">
              {CONTACT_INFO.map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  {href ? (
                    <a
                      href={href}
                      id={`footer-contact-${text.replace(/\s+/g, '-').toLowerCase().substring(0,20)}`}
                      className="flex items-start gap-3 group"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-orange/10 border border-accent-orange/20 text-accent-orange shrink-0 mt-0.5 group-hover:bg-accent-orange group-hover:text-white transition-all duration-300">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-body text-metal-400 text-sm leading-6 group-hover:text-white transition-colors duration-200">{text}</span>
                    </a>
                  ) : (
                    <div className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-orange/10 border border-accent-orange/20 text-accent-orange shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-body text-metal-500 text-sm leading-6">{text}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ────────────────────────────── */}
      <div className="border-t border-industrial-700">
        <div className="container-custom py-5 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-body text-metal-600 text-sm text-center sm:text-left">
              © {currentYear} Bıyık Metal Hurdacılık. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-4">
              {[
                { label: 'Gizlilik Politikası', to: '/gizlilik' },
                { label: 'KVKK',                to: '/kvkk' },
              ].map(({ label, to }) => (
                <Link
                  key={label}
                  to={to}
                  id={`footer-legal-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="font-body text-metal-600 text-xs hover:text-metal-400 transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
