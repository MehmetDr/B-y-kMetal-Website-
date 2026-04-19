import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  MapPin, PhoneCall, Mail, Clock, Send,
  CheckCircle2, ArrowRight, MessageSquare
} from 'lucide-react'

const WA_URL = 'https://wa.me/905XXXXXXXXX?text=Merhaba%2C%20bilgi%20almak%20istiyorum.'

/* ─── Animation Helpers ───────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
})

const stagger = (s = 0.1, d = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: s, delayChildren: d } },
})

/* ─── Components ──────────────────────────────────────────────────── */

function ContactHero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden bg-industrial-950">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 20%, rgba(249,115,22,0.1) 0%, transparent 70%)',
        }} className="absolute inset-0" />
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px),' +
            'repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(148,163,184,1) 39px,rgba(148,163,184,1) 40px)',
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-industrial-900 to-transparent" />
      </div>

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.1)}
          className="max-w-2xl mx-auto"
        >
          <motion.span variants={fadeUp()} className="section-eyebrow mb-4 block justify-center">
            İletişim
          </motion.span>
          <motion.h1 variants={fadeUp(0.05)} className="font-heading text-6xl lg:text-7xl text-white leading-none tracking-wider mb-6">
            BİZE <span className="text-gradient-orange">ULAŞIN</span>
          </motion.h1>
          <motion.p variants={fadeUp(0.1)} className="section-subtitle">
            Metal hurda alım/satımı, kablo kırma veya fiyat teklifi için bizimle iletişime geçin. Uzman ekibimiz size en kısa sürede dönüş yapacaktır.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

function ContactInfoCards() {
  const INFO = [
    {
      icon: MapPin,
      title: 'Tesis Adresi',
      content: 'Örnek Sanayi Sitesi, 14. Blok No: 28\nBaşakşehir / İstanbul',
    },
    {
      icon: PhoneCall,
      title: 'Telefon',
      content: '+90 5XX XXX XX XX\n+90 212 XXX XX XX',
    },
    {
      icon: Mail,
      title: 'E-Posta',
      content: 'info@biyikmetal.com\nsatis@biyikmetal.com',
    },
    {
      icon: Clock,
      title: 'Çalışma Saatleri',
      content: 'Pazartesi – Cumartesi\n08:00 – 19:00',
    },
  ]

  return (
    <motion.div variants={stagger(0.1)} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {INFO.map((item, i) => (
          <motion.div
            key={item.title}
            variants={fadeUp()}
            className="p-5 rounded-2xl bg-industrial-800/40 border border-industrial-700 hover:border-accent-orange/40 transition-colors duration-300 group"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent-orange/10 border border-accent-orange/20 text-accent-orange mb-4 group-hover:bg-accent-orange group-hover:text-white transition-all duration-300">
              <item.icon className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg text-white tracking-wide mb-2">{item.title}</h3>
            <p className="font-body text-metal-400 text-sm whitespace-pre-line leading-relaxed">
              {item.content}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div variants={fadeUp()}>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-accent-green/20 to-industrial-800 border border-accent-green/30 hover:border-accent-green transition-colors duration-300 group"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent-green text-industrial-950 shadow-[0_0_15px_rgba(34,197,94,0.4)]">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="font-heading text-xl text-white tracking-wider leading-none mb-1">WhatsApp'tan Yaz</p>
              <p className="font-body text-metal-400 text-xs text-accent-green/90">Anında Fiyat Teklifi Alın</p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-accent-green group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </motion.div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle') // idle, submitting, success

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('submitting')
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', Object.fromEntries(new FormData(e.target)))
      setStatus('success')
    }, 1000)
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-full p-10 text-center rounded-3xl bg-industrial-800/20 border border-accent-green/30"
      >
        <div className="w-16 h-16 rounded-full bg-accent-green/20 flex items-center justify-center mb-6 text-accent-green">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-heading text-3xl text-white tracking-wide mb-3">MESAJINIZ İLETİLDİ</h3>
        <p className="font-body text-metal-400 text-sm mb-6">
          Talebiniz başarıyla alınmıştır. İlgili ekibimiz en kısa sürede sizinle iletişime geçecektir.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="btn-ghost"
        >
          Yeni Mesaj Gönder
        </button>
      </motion.div>
    )
  }

  return (
    <motion.form
      variants={fadeUp(0.2)}
      onSubmit={handleSubmit}
      className="p-8 lg:p-10 rounded-3xl bg-gradient-card border border-industrial-600 shadow-industrial space-y-5"
    >
      <h3 className="font-heading text-3xl text-white tracking-wider mb-6">FORM DOLDURUN</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs font-semibold text-metal-400 uppercase tracking-widest">Ad Soyad</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full bg-industrial-900 border border-industrial-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
            placeholder="Adınız Soyadınız"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-xs font-semibold text-metal-400 uppercase tracking-widest">Telefon</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="w-full bg-industrial-900 border border-industrial-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
            placeholder="05XX XXX XX XX"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-xs font-semibold text-metal-400 uppercase tracking-widest">E-Posta (İsteğe Bağlı)</label>
        <input
          type="email"
          id="email"
          name="email"
          className="w-full bg-industrial-900 border border-industrial-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
          placeholder="ornek@mail.com"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="topic" className="text-xs font-semibold text-metal-400 uppercase tracking-widest">Konu / Hurda Türü</label>
        <input
          type="text"
          id="topic"
          name="topic"
          className="w-full bg-industrial-900 border border-industrial-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all"
          placeholder="Örn: Kablo Kırma, Bakır Hurda..."
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-xs font-semibold text-metal-400 uppercase tracking-widest">Mesajınız</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="w-full bg-industrial-900 border border-industrial-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-orange focus:ring-1 focus:ring-accent-orange transition-all resize-y"
          placeholder="Detaylı bilgi veya sorunuzu yazın..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full justify-center group mt-2"
      >
        {status === 'submitting' ? 'Gönderiliyor...' : 'Gönder'}
        {status !== 'submitting' && (
          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        )}
      </button>
    </motion.form>
  )
}

function ContactMap() {
  return (
    <section className="relative w-full h-[500px] bg-industrial-950 border-t border-industrial-800">
      {/* Decorative layer above map */}
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-industrial-900 to-transparent z-10 pointer-events-none" />
      
      <iframe
        title="Bıyık Metal Konum"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d192697.55169455323!2d28.87175395!3d41.0055005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caa7040068086b%3A0xe1ccfe98bc01b0d0!2zxLBzdGFuYnVs!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
        width="100%"
        height="100%"
        style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) opacity(0.8)' }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full object-cover"
      />
    </section>
  )
}

/* ─── Main Page ───────────────────────────────────────────────────── */
export default function ContactPage() {
  return (
    <>
      <Helmet>
        <title>İletişim | Bıyık Metal Hurdacılık</title>
        <meta
          name="description"
          content="Bıyık Metal Hurdacılık iletişim bilgileri. Adres, telefon ve WhatsApp üzerinden anında fiyat teklifi alabilirsiniz."
        />
      </Helmet>

      <ContactHero />

      <section className="bg-industrial-900 section-padding -mt-10 lg:-mt-16 relative z-20">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger(0.1)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
          >
            {/* Left Column: Info & Map Info */}
            <div className="space-y-10">
              <div>
                <motion.h2 variants={fadeUp()} className="font-heading text-4xl text-white tracking-wide mb-6">
                  BİLGİLERİMİZ
                </motion.h2>
                <motion.div variants={fadeUp()} className="accent-line mb-8" />
                <ContactInfoCards />
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:mt-4">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </section>

      <ContactMap />
    </>
  )
}
