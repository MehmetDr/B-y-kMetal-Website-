import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Phone, Recycle, Zap, ShieldCheck } from 'lucide-react'

/* ─── Constants ─────────────────────────────────────────────────────── */
const WHATSAPP_NUMBER = '905XXXXXXXXX' // placeholder — gerçek numara buraya

const BADGES = [
  { icon: Recycle,     label: 'Çevre Dostu Geri Dönüşüm' },
  { icon: ShieldCheck, label: 'Lisanslı & Güvenilir'      },
  { icon: Zap,         label: 'Hızlı Servis'               },
]

/* ─── Framer Motion Variants ────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
}

const badgeVariants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 1.0 + i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
}

/* ─── Animated counter hook ─────────────────────────────────────────── */
function useCountUp(target, duration = 1800, startDelay = 900) {
  const ref = useRef(null)

  useEffect(() => {
    let start = null
    let raf

    const step = (timestamp) => {
      if (!start) start = timestamp + startDelay
      const elapsed = timestamp - start
      if (elapsed < 0) { raf = requestAnimationFrame(step); return }
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      if (ref.current) ref.current.textContent = Math.round(ease * target).toLocaleString('tr-TR')
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, startDelay])

  return ref
}

/* ─── Stat Item ──────────────────────────────────────────────────────── */
function StatItem({ value, suffix = '', label, delay = 0 }) {
  const countRef = useCountUp(value, 1600, 900 + delay)

  return (
    <motion.div
      className="flex flex-col items-center text-center px-6 py-4 rounded-2xl
                 bg-white/40 border border-slate-200/60 backdrop-blur-sm
                 hover:border-primary-blue/40 transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0 + delay / 1000, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="font-heading text-4xl lg:text-5xl text-primary-blue leading-none">
        <span ref={countRef}>0</span>{suffix}
      </span>
      <span className="font-body text-slate-500 text-xs mt-1.5 uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  )
}

/* ─── HeroSection ────────────────────────────────────────────────────── */
export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      aria-label="Ana sayfa tanıtım bölümü"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* ── Layered Background ──────────────────────────────────────────── */}
      {/* 1. Base image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
      />

      {/* 2. Corporate dark blue overlay */}
      <div className="absolute inset-0 bg-[#002B49]/80" />

      {/* 3. Bottom fade to page background */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none" />

      {/* ── Floating geometric shapes (decorative) ──────────────────────── */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="absolute top-24 right-[8%] w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-32 left-[5%] w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />

          {/* Spinning ring — top right */}
          <motion.div
            className="absolute top-16 right-[12%] w-24 h-24 rounded-full border border-primary-blue/15 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute top-16 right-[12%] w-16 h-16 rounded-full border border-primary-blue/10 pointer-events-none"
            style={{ top: 'calc(4rem + 1rem)', right: 'calc(12% + 1rem)' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          />
        </>
      )}

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <div className="relative z-10 container-custom section-padding pt-36 lg:pt-40 flex flex-col items-center text-center">
        <motion.div
          className="max-w-5xl flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="section-eyebrow bg-white/10 text-white border-white/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              İstanbul'un Güvenilir Hurda Ortağı
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-6xl md:text-7xl lg:text-8xl text-white leading-none tracking-wide mb-8"
          >
            METAL{' '}
            <span className="relative">
              <span className="text-white">HURDALARI</span>
              {/* Underline accent */}
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-white rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
            <br />
            DEĞERE{' '}
            <span className="text-white">DÖNÜŞTÜRÜN</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-200 max-w-3xl mb-12 font-body"
          >
            Bıyık Metal Hurdacılık olarak; demir, bakır, alüminyum ve kablo hurdasını{' '}
            <strong className="text-white font-semibold">en yüksek fiyatla</strong> satın alıyor,
            profesyonel kablo kırma hizmetiyle atık malzemenizi{' '}
            <strong className="text-white font-semibold">ham maddeye</strong> dönüştürüyoruz.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center items-center gap-4 mb-14"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Merhaba%2C%20hurda%20fiyat%C4%B1%20almak%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-cta"
              className="btn-primary text-base px-8 py-4 rounded-2xl"
            >
              <Phone className="w-5 h-5" />
              WhatsApp ile Fiyat Al
            </a>

            <Link
              to="/hizmetler"
              id="hero-services-cta"
              className="btn-secondary text-base px-8 py-4 rounded-2xl"
            >
              Hizmetlerimiz
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 mb-16"
          >
            {BADGES.map(({ icon: Icon, label }, i) => (
              <motion.span
                key={label}
                custom={i}
                variants={badgeVariants}
                initial="hidden"
                animate="visible"
                className="badge-metal flex items-center gap-1.5"
              >
                <Icon className="w-3.5 h-3.5 text-primary-blue shrink-0" />
                {label}
              </motion.span>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl"
          >
            <StatItem value={15}   suffix="+"  label="Yıl Deneyim"      delay={0}   />
            <StatItem value={500}  suffix="+"  label="Mutlu Müşteri"     delay={100} />
            <StatItem value={5000} suffix="T"  label="İşlenen Hurda"     delay={200} />
            <StatItem value={100}  suffix="%"  label="Müşteri Memnuniyeti" delay={300} />
          </motion.div>

        </motion.div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────────────── */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <span className="font-body text-slate-400 text-xs uppercase tracking-widest">Kaydır</span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-primary-blue/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
        </motion.div>
      )}
    </section>
  )
}
