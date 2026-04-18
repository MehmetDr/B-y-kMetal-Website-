import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Zap, Recycle, Layers, Building2,
  ArrowRight, CheckCircle2,
} from 'lucide-react'

/* ─── Service Data ──────────────────────────────────────────────────── */
const SERVICES = [
  {
    id: 'kablo-kirma',
    featured: true,                           // büyük kart — en çok öne çıkan
    icon: Zap,
    iconColor: 'text-accent-orange',
    iconBg: 'bg-accent-orange/10 border-accent-orange/25',
    eyebrow: 'Uzman Hizmet',
    title: 'Kablo Kırma',
    subtitle: 'Endüstriyel Bakır Geri Kazanımı',
    description:
      'Atık kablolarınızı son teknoloji makinelerimizle işliyor, plastik kılıfları bakırdan ayırarak saf hammadde elde ediyoruz. Ton başına rekabetçi fiyatlar, anında ödeme.',
    features: [
      'Her türlü kablo çeşidi kabul',
      'Hijyenik & güvenli işlem',
      'Yerinde tartı & sertifika',
      'Gün içinde ödeme',
    ],
    link: '/kablo-kirma',
    linkLabel: 'Kablo Kırma Detayları',
    accentBorder: 'border-accent-orange/40',
    glowHover: 'hover:shadow-[0_8px_40px_rgba(249,115,22,0.22)]',
  },
  {
    id: 'hurda-alim',
    featured: true,                           // büyük kart — ikinci öne çıkan
    icon: Recycle,
    iconColor: 'text-accent-green',
    iconBg: 'bg-accent-green/10 border-accent-green/25',
    eyebrow: 'En Yüksek Fiyat',
    title: 'Hurda Alım & Satım',
    subtitle: 'Demir · Bakır · Alüminyum · Çelik',
    description:
      'Güncel piyasa fiyatlarının üzerinde tekliflerle her türlü metal hurdasını satın alıyoruz. Ücretsiz keşif, şeffaf tartı, hızlı ödeme garantisi.',
    features: [
      'Günlük güncellenen fiyat listesi',
      'Ücretsiz adres keşfi',
      'Nakit / EFT seçeneği',
      'Lisanslı & belgeli',
    ],
    link: '/hizmetler',
    linkLabel: 'Fiyat Listesini Gör',
    accentBorder: 'border-accent-green/40',
    glowHover: 'hover:shadow-[0_8px_40px_rgba(34,197,94,0.18)]',
  },
  {
    id: 'metal-isleme',
    featured: false,
    icon: Layers,
    iconColor: 'text-metal-300',
    iconBg: 'bg-metal-600/20 border-metal-600/30',
    eyebrow: 'Hammadde',
    title: 'Bakır & Alüminyum',
    subtitle: 'Ayırma & Sınıflandırma',
    description:
      'Ham metal hurdanızı cinsine ve kalitesine göre sınıflandırıp işliyor, geri dönüşüm zincirindeki en yüksek değeri elde etmenizi sağlıyoruz.',
    features: [
      'Bakır — alüminyum — pirinç',
      'XRF analiz cihazı',
      'Saflık sertifikası',
    ],
    link: '/hizmetler#metal-isleme',
    linkLabel: 'Detaylı İncele',
    accentBorder: 'border-metal-600/40',
    glowHover: 'hover:shadow-[0_8px_32px_rgba(148,163,184,0.12)]',
  },
  {
    id: 'kurumsal',
    featured: false,
    icon: Building2,
    iconColor: 'text-accent-orange',
    iconBg: 'bg-accent-orange/8 border-accent-orange/20',
    eyebrow: 'B2B Çözümler',
    title: 'Kurumsal Hurda Yönetimi',
    subtitle: 'Fabrika · İnşaat · Sanayi',
    description:
      'Fabrika sökümlerinden inşaat atıklarına kadar büyük hacimli kurumsal hurda projelerinde tamamlayıcı lojistik ve dokümantasyon desteği sunuyoruz.',
    features: [
      'Periyodik toplayım sözleşmesi',
      'LEED belgeli bertaraf',
      'Fatura & resmî sertifika',
    ],
    link: '/hizmetler#kurumsal',
    linkLabel: 'Detaylı İncele',
    accentBorder: 'border-accent-orange/30',
    glowHover: 'hover:shadow-[0_8px_32px_rgba(249,115,22,0.15)]',
  },
]

/* ─── Animation Variants ────────────────────────────────────────────── */
const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
}

const headerVariants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 48, scale: 0.97 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

/* ─── Feature Item ──────────────────────────────────────────────────── */
function FeatureItem({ text }) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
      <span className="font-body text-metal-400 text-sm leading-snug">{text}</span>
    </li>
  )
}

/* ─── Service Card ──────────────────────────────────────────────────── */
function ServiceCard({ service, index }) {
  const {
    featured, icon: Icon, iconColor, iconBg,
    eyebrow, title, subtitle, description,
    features, link, linkLabel,
    accentBorder, glowHover,
  } = service

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      className={`
        relative flex flex-col rounded-3xl p-7 lg:p-8
        bg-gradient-card border transition-all duration-400 ease-spring
        ${accentBorder} ${glowHover}
        hover:-translate-y-2
        ${featured ? 'lg:row-span-1' : ''}
      `}
    >
      {/* Featured ribbon */}
      {featured && (
        <span className="absolute top-5 right-5 badge-orange text-[10px] uppercase tracking-widest">
          ★ Öne Çıkan
        </span>
      )}

      {/* Icon box */}
      <div className={`icon-box ${iconBg} ${iconColor} mb-5 w-14 h-14`}>
        <Icon className="w-6 h-6" />
      </div>

      {/* Eyebrow */}
      <span className="section-eyebrow mb-2 text-xs">{eyebrow}</span>

      {/* Title */}
      <h3 className="font-heading text-display-md text-white tracking-wide leading-none mb-1">
        {title}
      </h3>

      {/* Subtitle */}
      <p className="font-body text-metal-500 text-xs uppercase tracking-widest mb-4">
        {subtitle}
      </p>

      {/* Accent divider */}
      <div className="accent-line mb-5" />

      {/* Description */}
      <p className="font-body text-metal-400 text-sm leading-relaxed mb-6 flex-1">
        {description}
      </p>

      {/* Feature list */}
      <ul className="space-y-2 mb-7">
        {features.map((f) => (
          <FeatureItem key={f} text={f} />
        ))}
      </ul>

      {/* CTA link */}
      <Link
        to={link}
        id={`services-card-link-${service.id}`}
        className={`
          inline-flex items-center gap-2 self-start
          font-body font-semibold text-sm
          group transition-all duration-300
          ${featured ? 'btn-primary px-5 py-2.5 rounded-xl' : 'text-metal-300 hover:text-accent-orange'}
        `}
      >
        {linkLabel}
        <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${featured ? '' : 'group-hover:translate-x-1'}`} />
      </Link>
    </motion.article>
  )
}

/* ─── ServicesSection ────────────────────────────────────────────────── */
export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      id="hizmetler"
      ref={ref}
      aria-labelledby="services-heading"
      className="relative section-padding bg-industrial-950 overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(249,115,22,0.055) 0%, transparent 65%)',
        }}
      />
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
            'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
        }}
      />

      <div className="relative z-10 container-custom">
        {/* ── Section Header ─────────────────────────────────────────── */}
        <motion.div
          className="mb-14 lg:mb-16"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.span variants={headerVariants} className="section-eyebrow mb-4 block">
            🔩 Ne Yapıyoruz
          </motion.span>

          <motion.h2
            id="services-heading"
            variants={headerVariants}
            className="section-title mb-4"
          >
            PROFESYONEl{' '}
            <span className="text-gradient-orange">HİZMETLERİMİZ</span>
          </motion.h2>

          <motion.div variants={headerVariants} className="accent-line mb-6" />

          <motion.p variants={headerVariants} className="section-subtitle">
            Demir pasından bakır tellerine, kablo kılıfından saf hammaddeye —{' '}
            <strong className="text-metal-300 font-semibold">her türlü metal atığı</strong> için
            güvenilir, hızlı ve şeffaf çözümler sunuyoruz.
          </motion.p>
        </motion.div>

        {/* ── Cards Grid ──────────────────────────────────────────────── */}
        {/*
          Layout:
            Desktop: 2 öne çıkan kart (büyük) | 2 standart kart (küçük)
            Tablet: 2 sütun
            Mobil: tek sütun
        */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6"
          variants={sectionVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </motion.div>

        {/* ── Bottom CTA strip ────────────────────────────────────────── */}
        <motion.div
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-5
                     p-6 rounded-2xl bg-industrial-800/50 border border-industrial-600"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: 0.7, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <p className="font-heading text-display-md text-white leading-none mb-1">
              Hangi hizmet size uygun?
            </p>
            <p className="font-body text-metal-500 text-sm">
              Uzmanlarımız ücretsiz danışmanlık ve keşif sunuyor.
            </p>
          </div>
          <a
            href="https://wa.me/905XXXXXXXXX?text=Merhaba%2C%20hizmetleriniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            id="services-section-whatsapp-cta"
            className="btn-primary shrink-0"
          >
            Ücretsiz Danışmanlık Al
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
