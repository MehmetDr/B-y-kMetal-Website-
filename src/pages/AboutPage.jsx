import { useRef, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  ShieldCheck, Recycle, Scale, Zap,
  ArrowRight, CheckCircle2, Heart,
  Users, Award, Leaf, Handshake, Clock,
  TrendingUp, Star,
} from 'lucide-react'

const WA_URL = 'https://wa.me/905XXXXXXXXX?text=Merhaba%2C%20bilgi%20almak%20istiyorum.'

/* ─── Animation helpers ───────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
})

const stagger = (s = 0.12, d = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: s, delayChildren: d } },
})

/* ─── Animated counter ────────────────────────────────────────────── */
function useCountUp(target, duration = 1800, startDelay = 300) {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let startTs = null
    let raf

    const step = (ts) => {
      if (!startTs) startTs = ts + startDelay
      const elapsed = ts - startTs
      if (elapsed < 0) { raf = requestAnimationFrame(step); return }
      const progress = Math.min(elapsed / duration, 1)
      const ease     = 1 - Math.pow(1 - progress, 3)
      if (ref.current) ref.current.textContent = Math.round(ease * target).toLocaleString('tr-TR')
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, startDelay])

  return ref
}

/* ─── DATA ────────────────────────────────────────────────────────── */
const STATS = [
  { value: 15,   suffix: '+',  label: 'Yıl Deneyim',            icon: Clock       },
  { value: 5000, suffix: 'T+', label: 'Geri Dönüştürülen Metal', icon: Recycle     },
  { value: 1200, suffix: '+',  label: 'Mutlu Müşteri',           icon: Users       },
  { value: 100,  suffix: '%',  label: 'Müşteri Memnuniyeti',     icon: Star        },
]

const VALUES = [
  {
    icon: Scale,
    color: 'text-accent-orange',
    bg:    'bg-accent-orange/10 border-accent-orange/25',
    title: 'Dürüst Tartım',
    desc:  'Kalibre edilmiş, sertifikalı basküllerimizle şeffaf tartım yapıyor; işlem tutanağını anında müşterilerimizle paylaşıyoruz.',
  },
  {
    icon: Leaf,
    color: 'text-accent-green',
    bg:    'bg-accent-green/10 border-accent-green/25',
    title: 'Çevre Odaklı',
    desc:  'Her ton geri dönüştürülen metal, madencilik kaynaklı 4 tonluk CO₂ salınımını önlüyor. Geleceğe karşı sorumluluğumuzu biliyoruz.',
  },
  {
    icon: Handshake,
    color: 'text-metal-300',
    bg:    'bg-metal-600/20 border-metal-600/30',
    title: 'Güvenilir İş Ortağı',
    desc:  'On beş yılı aşkın sektör deneyimimiz ve binlerce memnun müşterimizle İstanbul\'un en güvenilir hurda ortaklarından biriyiz.',
  },
  {
    icon: Zap,
    color: 'text-accent-orange',
    bg:    'bg-accent-orange/10 border-accent-orange/25',
    title: 'Hızlı & Kolay',
    desc:  "Arayın veya WhatsApp'tan yazın — aynı gün keşif, 24 saat içinde ödeme. Bürokrasi yok, bekleme yok.",
  },
]

const WHY_US = [
  { icon: ShieldCheck, text: 'Lisanslı ve denetimli işletme'             },
  { icon: Award,       text: 'TSE ve çevre belgeli ekipman'               },
  { icon: TrendingUp,  text: 'Günlük güncellenen piyasa fiyatları'        },
  { icon: Recycle,     text: '%99+ metal geri kazanım oranı'              },
  { icon: Users,       text: '1200+ memnun müşteri referansı'             },
  { icon: Heart,       text: 'İstanbul genelinde ücretsiz keşif ve nakliye' },
]

/* ─── Sub-sections ────────────────────────────────────────────────── */

/* A — Page Hero */
function AboutHero() {
  return (
    <section
      id="hakkimizda-hero"
      className="relative min-h-[52vh] flex items-center overflow-hidden bg-industrial-950"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          background:
            'radial-gradient(ellipse 60% 50% at 25% 40%, rgba(249,115,22,0.12) 0%, transparent 65%),' +
            'radial-gradient(ellipse 40% 35% at 80% 70%, rgba(249,115,22,0.06) 0%, transparent 60%)',
        }} className="absolute inset-0" />
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
            'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-industrial-950 to-transparent" />
      </div>

      {/* Deco ring */}
      <motion.div
        className="absolute top-16 right-[10%] w-40 h-40 rounded-full border border-accent-orange/10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 container-custom section-padding pt-32 lg:pt-36">
        <motion.div
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp(0)} className="flex items-center gap-2 mb-6 text-sm font-body">
            <Link to="/" className="text-metal-500 hover:text-accent-orange transition-colors">Ana Sayfa</Link>
            <span className="text-metal-600">/</span>
            <span className="text-metal-400">Hakkımızda</span>
          </motion.div>

          <motion.span variants={fadeUp(0.05)} className="section-eyebrow mb-5 block">
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-orange opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-orange" />
            </span>
            Bıyık Metal Hurdacılık
          </motion.span>

          <motion.h1 variants={fadeUp(0.1)} className="font-heading text-display-2xl text-white leading-none tracking-wide mb-5">
            15 YILLIK{' '}
            <span className="relative">
              <span className="text-gradient-orange">DENEYİM</span>
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-gradient-orange rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
            <br />
            <span className="text-gradient-metal">GÜVENİLİR ORTAK</span>
          </motion.h1>

          <motion.p variants={fadeUp(0.15)} className="section-subtitle mb-8">
            Metal hurda sektöründe{' '}
            <strong className="text-metal-300 font-semibold">şeffaflık, dürüstlük ve çevresel sorumluluk</strong>{' '}
            ilkeleriyle faaliyet gösteren Bıyık Metal; İstanbul'da binlerce müşteriye güvenilir hurda alım, satım ve kablo kırma hizmetleri sunmaktadır.
          </motion.p>

          <motion.div variants={fadeUp(0.2)} className="flex flex-wrap gap-3">
            {['15+ Yıl', 'Lisanslı', '%100 Şeffaf', 'Çevre Dostu'].map((t) => (
              <span key={t} className="badge-orange">{t}</span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* B — Story + Values */
function AboutStorySection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section id="hikayemiz" className="relative section-padding bg-industrial-900 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 50% at 90% 30%, rgba(249,115,22,0.055) 0%, transparent 65%)' }}
      />

      <div ref={ref} className="relative z-10 container-custom">

        {/* Two-col: text + visual card */}
        <motion.div
          variants={stagger(0.1, 0.05)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 lg:mb-24"
        >
          {/* Left — copy */}
          <div>
            <motion.span variants={fadeUp()} className="section-eyebrow mb-4 block">
              Hikayemiz
            </motion.span>
            <motion.h2 variants={fadeUp(0.05)} className="section-title mb-4">
              GELECEĞİ{' '}
              <span className="text-gradient-orange">GERİ DÖNÜŞTÜREN</span>{' '}
              MARKA
            </motion.h2>
            <motion.div variants={fadeUp(0.08)} className="accent-line mb-7" />

            <motion.div variants={fadeUp(0.1)} className="space-y-5 font-body text-metal-400 text-base leading-relaxed">
              <p>
                Bıyık Metal Hurdacılık, 2009 yılında İstanbul'da küçük bir atölye olarak kuruldu.
                Kurucumuz, metal hurda sektöründeki belirsiz fiyatlandırma ve şeffaf olmayan tartım
                süreçlerine bir çözüm üretmek amacıyla yola çıktı.
              </p>
              <p>
                Bugün <strong className="text-metal-300 font-semibold">15 yılı aşkın deneyim</strong>,
                saatlik 2 ton kapasiteli endüstriyel kablo kırma ekipmanı, XRF analiz cihazı ve
                kalibre edilmiş basküllerimizle İstanbul'un en güvenilir hurda işleme tesislerinden
                biri haline geldik.
              </p>
              <p>
                <strong className="text-metal-300 font-semibold">5.000 ton'dan fazla metali</strong>{' '}
                geri dönüştürerek hem çevreye hem de müşterilerimizin cebine katkı sağladık.
                Dürüst tartım, günlük piyasa fiyatı ve aynı gün ödeme garantimiz hiçbir zaman
                değişmedi.
              </p>
            </motion.div>

            <motion.div variants={fadeUp(0.15)} className="mt-8 flex flex-wrap gap-4">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="about-story-whatsapp"
                className="btn-primary"
              >
                Hemen İletişime Geç
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link to="/hizmetler" id="about-story-services" className="btn-ghost">
                Hizmetlerimiz
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right — decorative info card */}
          <motion.div
            variants={fadeUp(0.1)}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-3xl bg-gradient-card border border-industrial-600 p-8 shadow-industrial">
              {/* Orange corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-3xl bg-accent-orange/5 rounded-tl-none rounded-bl-none rounded-br-3xl" />

              <div className="flex items-center gap-4 mb-7">
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-orange shadow-glow-orange-sm">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-heading text-2xl text-white tracking-wider leading-none">BIYIK METAL</p>
                  <p className="font-body text-metal-500 text-xs tracking-widest uppercase mt-0.5">Hurdacılık · Est. 2009</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Faaliyet Alanı',   value: 'İstanbul & çevre iller'  },
                  { label: 'Kuruluş Yılı',     value: '2009'                    },
                  { label: 'Ekip Büyüklüğü',   value: '12+ uzman personel'      },
                  { label: 'Kapasite',         value: '2 ton/saat kablo kırma'  },
                  { label: 'Çalışma Saatleri', value: 'Pzt – Cmt 08:00–18:00'  },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-industrial-700 last:border-0">
                    <span className="font-body text-metal-500 text-sm">{label}</span>
                    <span className="font-body text-white text-sm font-semibold">{value}</span>
                  </div>
                ))}
              </div>

              {/* Eco stamp */}
              <div className="mt-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-accent-green/8 border border-accent-green/20">
                <Recycle className="w-5 h-5 text-accent-green shrink-0" />
                <span className="font-body text-accent-green text-sm font-semibold">%100 Çevre Dostu Geri Dönüşüm</span>
              </div>
            </div>

            {/* Floating mini tag — overlapping */}
            <div className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-xl bg-accent-orange shadow-glow-orange-sm">
              <p className="font-heading text-white text-lg leading-none">15+</p>
              <p className="font-body text-orange-200 text-[10px] uppercase tracking-widest">Yıl Deneyim</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Values grid */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUp()} className="mb-10">
            <span className="section-eyebrow mb-3 block">Değerlerimiz</span>
            <h2 className="section-title">
              İLKELERİMİZ <span className="text-gradient-orange">FARK YARATIR</span>
            </h2>
            <div className="accent-line mt-4" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.97 },
                  visible: {
                    opacity: 1, y: 0, scale: 1,
                    transition: { delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="card-feature group"
              >
                {/* Glow on hover via card-feature class */}
                <div className={`icon-box ${v.bg} ${v.color} mb-5`}>
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-display-md text-white tracking-wide leading-none mb-3">
                  {v.title}
                </h3>
                <div className="accent-line mb-4" />
                <p className="font-body text-metal-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* C — Stats counter row */
function StatCounter({ value, suffix, label, icon: Icon, delay = 0 }) {
  const countRef = useCountUp(value, 1800, delay)
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, margin: '-40px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + delay / 1000, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="stat-card group"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-accent-orange/10 border border-accent-orange/20 text-accent-orange mb-4 group-hover:bg-accent-orange group-hover:text-white transition-all duration-300">
        <Icon className="w-5 h-5" />
      </div>
      <div className="stat-number">
        <span ref={countRef}>0</span>
        <span>{suffix}</span>
      </div>
      <p className="stat-label">{label}</p>
    </motion.div>
  )
}

/* D — Why Us */
function WhyUsSection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section id="neden-biz" className="relative section-padding bg-industrial-950 overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 55% 60% at 10% 60%, rgba(249,115,22,0.07) 0%, transparent 65%)' }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{
        backgroundImage:
          'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
          'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
      }} />

      <div ref={ref} className="relative z-10 container-custom">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          variants={stagger(0.1)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.span variants={fadeUp()} className="section-eyebrow mb-4 block justify-center">
            Güven & Kalite
          </motion.span>
          <motion.h2 variants={fadeUp(0.05)} className="section-title mb-4">
            NEDEN{' '}
            <span className="text-gradient-orange">BIZI</span>{' '}
            SEÇMELI?
          </motion.h2>
          <motion.div variants={fadeUp(0.08)} className="accent-line mx-auto mb-6" />
          <motion.p variants={fadeUp(0.1)} className="section-subtitle mx-auto text-center">
            15 yılda öğrendiklerimizi pratiğe döküyoruz — her servisimizde.
          </motion.p>
        </motion.div>

        {/* Stat row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {STATS.map((s, i) => (
            <StatCounter key={s.label} {...s} delay={i * 150} />
          ))}
        </div>

        {/* Two-col: Why-us list + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — checklist */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-4"
          >
            {WHY_US.map((item, i) => (
              <motion.div
                key={item.text}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: {
                    opacity: 1, x: 0,
                    transition: { delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="flex items-center gap-4 p-4 rounded-2xl
                           bg-industrial-800/50 border border-industrial-600
                           hover:border-accent-orange/35 hover:bg-industrial-800
                           transition-all duration-300 group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl
                               bg-accent-orange/10 border border-accent-orange/20 text-accent-orange
                               group-hover:bg-accent-orange group-hover:text-white
                               transition-all duration-300 shrink-0">
                  <item.icon className="w-4.5 h-4.5" />
                </div>
                <span className="font-body text-metal-300 text-sm group-hover:text-white transition-colors duration-300">
                  {item.text}
                </span>
                <CheckCircle2 className="w-4 h-4 text-accent-green ml-auto shrink-0" />
              </motion.div>
            ))}
          </motion.div>

          {/* Right — CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden p-8 lg:p-10
                       border border-accent-orange/30
                       bg-gradient-to-br from-industrial-800 to-industrial-900
                       shadow-[0_0_50px_rgba(249,115,22,0.1)]"
          >
            {/* Decorative glows */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent-orange/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-accent-orange/6 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-accent-orange/15 border border-accent-orange/30 text-accent-orange mb-6">
                <Heart className="w-7 h-7" />
              </div>

              <h3 className="font-heading text-display-md text-white leading-none tracking-wide mb-4">
                BİZİMLE<br />
                <span className="text-gradient-orange">ÇALIŞMAK KOLAY</span>
              </h3>

              <p className="font-body text-metal-400 text-sm leading-relaxed mb-8">
                WhatsApp'tan bir mesaj gönderin — 5 dakika içinde fiyat, aynı gün keşif, 24 saat içinde ödeme.
                Evet, bu kadar basit.
              </p>

              <div className="space-y-3">
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="why-us-whatsapp-cta"
                  className="btn-primary w-full justify-center"
                >
                  WhatsApp'tan Ulaş
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/iletisim"
                  id="why-us-contact-link"
                  className="btn-ghost w-full justify-center text-sm"
                >
                  İletişim Formu
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── Page ────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>Hakkımızda | Bıyık Metal Hurdacılık</title>
        <meta
          name="description"
          content="Bıyık Metal Hurdacılık hakkında — 15 yıldır İstanbul'da güvenilir hurda alım, satım ve kablo kırma hizmetleri. Dürüst tartım, aynı gün ödeme, çevre dostu geri dönüşüm."
        />
      </Helmet>

      <AboutHero />
      <AboutStorySection />
      <WhyUsSection />
    </>
  )
}
