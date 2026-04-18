import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Recycle, Scale, Zap, ShieldCheck } from 'lucide-react'
import { useCountUp } from '../../hooks/useCountUp'

/* ─── Quick stats shown on homepage ─────────────────────────────── */
const QUICK_STATS = [
  { value: 15,   suffix: '+',  label: 'Yıl Deneyim'             },
  { value: 5000, suffix: 'T+', label: 'Geri Dönüştürülen Metal' },
  { value: 1200, suffix: '+',  label: 'Mutlu Müşteri'           },
  { value: 100,  suffix: '%',  label: 'Müşteri Memnuniyeti'     },
]

const TRUST_POINTS = [
  { icon: Scale,      text: 'XRF analiz cihazı & kalibreli baskül ile şeffaf tartım' },
  { icon: Recycle,    text: '5.000 ton+ metal geri dönüştürüldü — sıfır kimyasal atık' },
  { icon: ShieldCheck, text: 'Lisanslı işletme · aynı gün ödeme garantisi'            },
  { icon: Zap,        text: 'Aynı gün keşif, İstanbul genelinde ücretsiz hizmet'     },
]

/* ─── Counter item ───────────────────────────────────────────────── */
function QuickStatItem({ value, suffix, label, delay }) {
  const countRef = useCountUp(value, 1600, delay)
  return (
    <div className="flex flex-col items-center text-center px-4 py-5 rounded-2xl
                    bg-industrial-800/40 border border-industrial-600/60
                    hover:border-accent-orange/40 transition-colors duration-300">
      <span className="font-heading text-4xl lg:text-5xl text-accent-orange leading-none">
        <span ref={countRef}>0</span>{suffix}
      </span>
      <span className="font-body text-metal-500 text-xs mt-2 uppercase tracking-widest">
        {label}
      </span>
    </div>
  )
}

/* ─── AboutPreviewSection ────────────────────────────────────────── */
export default function AboutPreviewSection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      id="hakkimizda-ozet"
      ref={ref}
      aria-labelledby="about-preview-heading"
      className="relative section-padding bg-industrial-900 overflow-hidden"
    >
      {/* Faint bg accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 15% 55%, rgba(249,115,22,0.07) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: copy ──────────────────────────────────────────── */}
          <motion.div
            variants={{
              hidden:  {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
            }}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.span
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } } }}
              className="section-eyebrow mb-4 block"
            >
              Bıyık Metal Hakkında
            </motion.span>

            <motion.h2
              id="about-preview-heading"
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } } }}
              className="section-title mb-4"
            >
              GÜVENİLİR,{' '}
              <span className="text-gradient-orange">DÜRÜST</span>
              <br />VE ÇEVRE DOSTU
            </motion.h2>

            <motion.div
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } }}
              className="accent-line mb-7"
            />

            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } } }}
              className="font-body text-metal-400 text-base leading-relaxed mb-8"
            >
              2009'dan bu yana{' '}
              <strong className="text-metal-300 font-semibold">dürüst tartım, şeffaf fiyatlandırma</strong>{' '}
              ve çevre dostu geri dönüşüm anlayışıyla İstanbul'a hizmet ediyoruz.
              Metal hurdanızı değerli hammaddeye dönüştürmek için doğru adrestesiniz.
            </motion.p>

            {/* Trust points */}
            <motion.ul
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              className="space-y-3 mb-8"
            >
              {TRUST_POINTS.map(({ icon: Icon, text }) => (
                <motion.li
                  key={text}
                  variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}
                  className="flex items-start gap-3"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-orange/10 border border-accent-orange/20 text-accent-orange shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-body text-metal-400 text-sm leading-snug">{text}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
            >
              <Link
                to="/hakkimizda"
                id="about-preview-learn-more"
                className="btn-secondary inline-flex"
              >
                Daha Fazla Öğren
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* ── Right: stats grid ────────────────────────────────────── */}
          <div>
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              {QUICK_STATS.map((s, i) => (
                <QuickStatItem key={s.label} {...s} delay={inView ? 300 + i * 150 : 99999} />
              ))}
            </motion.div>

            {/* Bottom accent card */}
            <motion.div
              className="mt-5 p-5 rounded-2xl bg-gradient-card border border-industrial-600
                         flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-green/10 border border-accent-green/20 text-accent-green shrink-0">
                <Recycle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-heading text-white text-lg leading-none tracking-wide">%100 Çevre Dostu</p>
                <p className="font-body text-metal-500 text-xs mt-1 leading-snug">
                  Her ton geri dönüştürülen metal, 4 ton CO₂ salınımını önlüyor.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
