import { useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Zap, ArrowRight, Phone, CheckCircle2,
  ClipboardCheck, Settings2, Gem,
  Wifi, Home, Factory, Car, Server, Workflow, Cable,
  ShieldCheck, Clock, BadgeCheck, Truck,
} from 'lucide-react'

const WA_NUMBER  = '905XXXXXXXXX'
const WA_MESSAGE = 'Merhaba%2C%20kablo%20k%C4%B1rma%20hizmeti%20i%C3%A7in%20fiyat%20almak%20istiyorum.'
const WA_URL     = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`

/* ─── Framer helpers ──────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
})

const stagger = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
})

/* ─── 1. DATA ─────────────────────────────────────────────────────── */

/* Process steps */
const STEPS = [
  {
    number: '01',
    icon: ClipboardCheck,
    title: 'Ekspertiz & Tartım',
    description:
      'Kablolarınız uzman ekibimiz tarafından XRF analiz cihazıyla incelenir, cinsine ve kalitesine göre sınıflandırılır. Şeffaf tartım sürecinde anında kg/ton bazlı fiyat teklifi sunulur.',
    detail: 'Sertifikalı & kalibreli baskül · İstanbul geneli ücretsiz keşif · Anlık fiyat garantisi',
    color: 'from-accent-orange/20 to-accent-orange/5',
    iconColor: 'text-accent-orange',
    borderColor: 'border-accent-orange/30',
    connectorColor: 'bg-accent-orange',
  },
  {
    number: '02',
    icon: Settings2,
    title: 'Kırma & Ayrıştırma',
    description:
      'Endüstriyel kablo kırma makinelerimiz, plastik kılıf ile metal iletkeni mekanik olarak ayırır. İşlem sırasında kimyasal madde kullanılmaz; çevre dostu ve güvenli proses.',
    detail: 'Saatlik 2 ton kapasite · %99,2 metal geri kazanım oranı · Sıfır kimyasal atık',
    color: 'from-metal-600/20 to-metal-600/5',
    iconColor: 'text-metal-300',
    borderColor: 'border-metal-600/30',
    connectorColor: 'bg-metal-500',
  },
  {
    number: '03',
    icon: Gem,
    title: '%99 Saf Bakır / Alüminyum',
    description:
      'Ayrıştırılan metal granüller titreşimli elek ve hava sınıflandırıcıdan geçirilir; saf bakır veya alüminyum granül olarak çıkar. Hammadde kalitesinde teslim garantisi.',
    detail: 'Cu ≥ %99,2 saflık · Al ≥ %98,5 saflık · Saflık sertifikası ile teslim',
    color: 'from-accent-green/20 to-accent-green/5',
    iconColor: 'text-accent-green',
    borderColor: 'border-accent-green/30',
    connectorColor: 'bg-accent-green',
  },
]

/* Cable types */
const CABLE_TYPES = [
  {
    icon: Home,
    title: 'Tesisat & NYY Kabloları',
    desc: 'Bina içi tesisat, NYY/NYAF, kırmızı-sarı-mavi çok damarlı kablolar.',
  },
  {
    icon: Wifi,
    title: 'Veri / Network Kabloları',
    desc: 'Cat5, Cat6, Cat7, fiber optik kablo kılıfları, UTP/STP kablolar.',
  },
  {
    icon: Factory,
    title: 'Antigron & Sanayi Kabloları',
    desc: 'Antigron örgü kablolar, ekranlı kontrol kabloları, endüstriyel güç kabloları.',
  },
  {
    icon: Car,
    title: 'Araç & Makine Telleri',
    desc: 'Hurda araç kablo demetleri, alternatör sargıları, motor bobinleri.',
  },
  {
    icon: Server,
    title: 'Enerji & Güç Kabloları',
    desc: 'YHT, OG/AG enerji kabloları, trafo sarımları, Alüminyum iletkenler.',
  },
  {
    icon: Workflow,
    title: 'Diğer Mixed Kablolar',
    desc: 'Karışık kablo demetleri, eski elektronik cihaz telleri, transformatör sargıları.',
  },
]

/* Trust badges */
const TRUST = [
  { icon: ShieldCheck, label: 'Lisanslı İşletme' },
  { icon: Clock,       label: 'Gün İçi Ödeme'    },
  { icon: BadgeCheck,  label: 'XRF Analizi'       },
  { icon: Truck,       label: 'Ücretsiz Keşif'    },
]

/* ─── Sub-components ──────────────────────────────────────────────── */

/* Animated section wrapper */
function AnimatedSection({ children, className = '', margin = '-80px 0px' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin })
  return (
    <motion.div
      ref={ref}
      variants={stagger()}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* Step connector line (desktop) */
function StepConnector({ color }) {
  return (
    <div className="hidden lg:flex items-center justify-center w-16 shrink-0 mt-10">
      <div className={`h-0.5 w-full ${color} opacity-40`} />
      <ArrowRight className="w-5 h-5 text-metal-600 -ml-1 shrink-0" />
    </div>
  )
}

/* ─── Page sections ───────────────────────────────────────────────── */

/* 1 ── HERO */
function CableHero() {
  return (
    <section
      id="kablo-kirma-hero"
      className="relative min-h-[70vh] flex items-center overflow-hidden bg-industrial-950"
    >
      {/* Layered background */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          background:
            'radial-gradient(ellipse 65% 55% at 20% 40%, rgba(249,115,22,0.14) 0%, transparent 65%),' +
            'radial-gradient(ellipse 45% 35% at 85% 70%, rgba(249,115,22,0.07) 0%, transparent 60%)',
        }} className="absolute inset-0" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
            'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
        }} />
        {/* Diagonal scratches */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'repeating-linear-gradient(58deg,transparent,transparent 6px,rgba(148,163,184,1) 6px,rgba(148,163,184,1) 7px)',
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-industrial-950 to-transparent" />
      </div>

      {/* Spinning deco rings */}
      <motion.div
        className="absolute top-20 right-[8%] w-48 h-48 rounded-full border border-accent-orange/10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute top-20 right-[8%] w-28 h-28 rounded-full border border-accent-orange/15 pointer-events-none"
        style={{ top: 'calc(5rem + 2.5rem)', right: 'calc(8% + 2.5rem)' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 container-custom section-padding pt-32 lg:pt-36">
        <motion.div
          variants={stagger(0.11, 0.1)}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Breadcrumb */}
          <motion.div variants={fadeUp(0)} className="flex items-center gap-2 mb-6 text-sm font-body">
            <Link to="/" className="text-metal-500 hover:text-accent-orange transition-colors">Ana Sayfa</Link>
            <span className="text-metal-600">/</span>
            <span className="text-metal-400">Kablo Kırma</span>
          </motion.div>

          {/* Eyebrow */}
          <motion.span variants={fadeUp(0.05)} className="section-eyebrow mb-5 block">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-orange" />
            </span>
            Endüstriyel Kablo Kırma Hizmeti
          </motion.span>

          {/* Heading */}
          <motion.h1 variants={fadeUp(0.1)} className="font-heading text-display-2xl text-white leading-none tracking-wide mb-5">
            KABLO{' '}
            <span className="relative">
              <span className="text-gradient-orange">KIRMA</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-gradient-orange rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
            <br />
            <span className="text-gradient-metal">HİZMETİ</span>
          </motion.h1>

          {/* Sub */}
          <motion.p variants={fadeUp(0.15)} className="section-subtitle mb-8">
            Atık kablolarınızı{' '}
            <strong className="text-metal-300 font-semibold">%99 saflıkta bakır ve alüminyum granüle</strong>{' '}
            dönüştürüyoruz. İstanbul genelinde ücretsiz keşif, kimyasal içermeyen temiz işlem, gün içi ödeme.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp(0.2)} className="flex flex-wrap gap-4 mb-10">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="cable-hero-whatsapp-cta"
              className="btn-primary text-base px-8 py-4 rounded-2xl"
            >
              <Phone className="w-5 h-5" />
              Anında Fiyat Al
            </a>
            <a
              href="#surec"
              id="cable-hero-process-link"
              className="btn-ghost text-base px-8 py-4 rounded-2xl"
            >
              Süreci İncele
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.div variants={fadeUp(0.25)} className="flex flex-wrap gap-3">
            {TRUST.map(({ icon: Icon, label }) => (
              <span key={label} className="badge-metal flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-accent-orange shrink-0" />
                {label}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* 2 ── PROCESS */
function ProcessSection() {
  const ref  = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section id="surec" className="relative section-padding bg-industrial-900 overflow-hidden">
      {/* faint bg accent */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 70%)' }}
      />

      <div ref={ref} className="relative z-10 container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-14 lg:mb-16"
          variants={stagger(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.span variants={fadeUp()} className="section-eyebrow mb-4 block justify-center">
            Nasıl Çalışır?
          </motion.span>
          <motion.h2 variants={fadeUp(0.05)} className="section-title mb-4">
            3 ADIMDA{' '}
            <span className="text-gradient-orange">KABLO KIRMA</span>
          </motion.h2>
          <motion.div variants={fadeUp(0.08)} className="accent-line mx-auto mb-6" />
          <motion.p variants={fadeUp(0.1)} className="section-subtitle mx-auto text-center">
            Şeffaf, hızlı ve çevre dostu sürecimizle kablolarınız değerli hammaddeye dönüşür.
          </motion.p>
        </motion.div>

        {/* Steps — desktop: row with connectors | mobile: vertical */}
        <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-0">
          {STEPS.map((step, i) => (
            <div key={step.number} className="flex flex-col lg:flex-row items-stretch flex-1">
              {/* Card */}
              <motion.div
                ref={ref}
                custom={i}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.96 },
                  visible: {
                    opacity: 1, y: 0, scale: 1,
                    transition: { delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className={`
                  relative flex flex-col flex-1 p-7 lg:p-8 rounded-3xl
                  bg-gradient-to-b ${step.color}
                  border ${step.borderColor}
                  transition-all duration-400 hover:-translate-y-2
                  hover:shadow-[0_8px_40px_rgba(249,115,22,0.15)]
                `}
              >
                {/* Step number background watermark */}
                <span className="absolute top-5 right-6 font-heading text-7xl text-white/5 select-none leading-none">
                  {step.number}
                </span>

                {/* Step badge */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`step-number border-2 ${step.borderColor} ${step.iconColor} font-heading text-lg w-10 h-10`}>
                    {step.number}
                  </div>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-industrial-800 border ${step.borderColor}`}>
                    <step.icon className={`w-5 h-5 ${step.iconColor}`} />
                  </div>
                </div>

                <h3 className="font-heading text-display-md text-white leading-none tracking-wide mb-3">
                  {step.title}
                </h3>

                <div className={`w-10 h-0.5 ${step.connectorColor} rounded-full mb-5 opacity-60`} />

                <p className="font-body text-metal-400 text-sm leading-relaxed mb-6 flex-1">
                  {step.description}
                </p>

                {/* Detail pills */}
                <div className="flex flex-col gap-1.5">
                  {step.detail.split(' · ').map((d) => (
                    <span key={d} className="flex items-center gap-2 text-xs font-body text-metal-500">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${step.iconColor} shrink-0`} />
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Desktop connector arrow */}
              {i < STEPS.length - 1 && (
                <StepConnector color={step.connectorColor} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 3 ── CABLE TYPES */
function CableTypesSection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section id="kablo-turleri" className="relative section-padding bg-industrial-950 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
        backgroundImage:
          'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
          'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
      }} />

      <div ref={ref} className="relative z-10 container-custom">
        {/* Header */}
        <motion.div
          className="mb-12 lg:mb-14"
          variants={stagger(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.span variants={fadeUp()} className="section-eyebrow mb-4 block">
            <Cable className="w-4 h-4" />
            Kabul Ettiğimiz Kablo Türleri
          </motion.span>
          <motion.h2 variants={fadeUp(0.05)} className="section-title mb-4">
            HANGİ{' '}
            <span className="text-gradient-orange">KABLOLAR</span>
            {' '}KABUL EDİLİR?
          </motion.h2>
          <motion.div variants={fadeUp(0.08)} className="accent-line mb-6" />
          <motion.p variants={fadeUp(0.1)} className="section-subtitle">
            Tesisat telinden endüstriyel güç kablolarına kadar neredeyse{' '}
            <strong className="text-metal-300 font-semibold">her tür kablo ve sarımı</strong> işliyoruz.
            Emin değilseniz WhatsApp'tan fotoğraf gönderin — 5 dakikada yanıt verelim.
          </motion.p>
        </motion.div>

        {/* Cable type grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={stagger(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {CABLE_TYPES.map((cable, i) => (
            <motion.div
              key={cable.title}
              variants={{
                hidden: { opacity: 0, y: 36, scale: 0.97 },
                visible: {
                  opacity: 1, y: 0, scale: 1,
                  transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="group flex items-start gap-4 p-6 rounded-2xl
                         bg-gradient-card border border-industrial-600
                         transition-all duration-400 ease-spring
                         hover:-translate-y-1 hover:border-accent-orange/40
                         hover:shadow-[0_6px_32px_rgba(249,115,22,0.12)]"
            >
              <div className="icon-box shrink-0 group-hover:bg-accent-orange/15 transition-colors duration-300">
                <cable.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl text-white tracking-wide leading-none mb-2">
                  {cable.title}
                </h3>
                <p className="font-body text-metal-500 text-sm leading-relaxed">
                  {cable.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* "Don't see your type?" note */}
        <motion.p
          className="mt-8 text-center font-body text-metal-600 text-sm"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Listede göremediğiniz kablo türleri için{' '}
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="cable-types-wa-link"
            className="text-accent-orange hover:underline transition-colors"
          >
            WhatsApp'tan sorun
          </a>{' '}
          — büyük ihtimalle kabul edebiliriz.
        </motion.p>
      </div>
    </section>
  )
}

/* 4 ── CTA BANNER */
function CableCTASection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section
      id="kablo-cta"
      ref={ref}
      className="relative section-padding-sm bg-industrial-900 overflow-hidden"
    >
      {/* Orange gradient background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(249,115,22,0.10) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 container-custom">
        <motion.div
          className="relative rounded-3xl overflow-hidden
                     border border-accent-orange/30
                     bg-gradient-to-br from-industrial-800 via-industrial-800 to-industrial-900
                     shadow-[0_0_60px_rgba(249,115,22,0.12)]"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Decorative corner glow */}
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-accent-orange/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-accent-orange/8 blur-3xl pointer-events-none" />

          <div className="relative z-10 p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left: copy */}
            <div className="text-center lg:text-left max-w-xl">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-orange/15 border border-accent-orange/30 text-accent-orange mb-6">
                <Zap className="w-7 h-7" />
              </div>

              <h2 className="font-heading text-display-lg text-white leading-none tracking-wide mb-4">
                ELİNİZDEKİ KABLOLAR İÇİN{' '}
                <span className="text-gradient-orange">ANINDA FİYAT</span>{' '}
                ALIN
              </h2>

              <p className="font-body text-metal-400 text-base leading-relaxed mb-6">
                Fotoğraf atın, 5 dakika içinde kg/ton fiyatı öğrenin.
                İstanbul genelinde ücretsiz keşif, aynı gün ödeme.
              </p>

              {/* Mini trust chips */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {['Ücretsiz Keşif', 'Aynı Gün Ödeme', 'Lisanslı İşletme', 'Saflık Sertifikası'].map((t) => (
                  <span key={t} className="badge-orange text-[11px]">
                    <CheckCircle2 className="w-3 h-3" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: action card */}
            <motion.div
              className="shrink-0 flex flex-col items-center gap-4 w-full lg:w-auto"
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="cable-cta-whatsapp-main"
                className="btn-primary text-lg px-10 py-5 rounded-2xl w-full lg:w-auto justify-center"
              >
                <Phone className="w-6 h-6" />
                WhatsApp'tan Fiyat Al
              </a>

              <p className="font-body text-metal-600 text-xs text-center">
                Pazartesi – Cumartesi &nbsp;·&nbsp; 08:00 – 18:00
              </p>

              <div className="flex items-center gap-3 mt-1">
                <div className="h-px w-16 bg-industrial-600" />
                <span className="font-body text-metal-600 text-xs">veya</span>
                <div className="h-px w-16 bg-industrial-600" />
              </div>

              <Link
                to="/iletisim"
                id="cable-cta-contact-link"
                className="btn-ghost text-sm px-6 py-3 rounded-xl w-full lg:w-auto justify-center"
              >
                İletişim Formu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Page ────────────────────────────────────────────────────────── */
export default function CableBreakingPage() {
  return (
    <>
      <Helmet>
        <title>Kablo Kırma Hizmeti | Bıyık Metal Hurdacılık</title>
        <meta
          name="description"
          content="İstanbul'da profesyonel kablo kırma hizmeti. %99 saf bakır ve alüminyum geri kazanımı, saatlik 2 ton kapasite, ücretsiz keşif ve aynı gün ödeme garantisi."
        />
      </Helmet>

      <CableHero />
      <ProcessSection />
      <CableTypesSection />
      <CableCTASection />
    </>
  )
}
