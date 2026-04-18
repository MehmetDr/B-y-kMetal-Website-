import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/layout/Layout'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'

// ── Placeholder pages (will be replaced step by step) ──────────────
function ComingSoon({ title }) {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center section-padding text-center">
      <span className="section-eyebrow mb-4">🔩 Bıyık Metal</span>
      <h1 className="section-title text-gradient-orange">{title}</h1>
      <div className="accent-line mx-auto mt-4" />
      <p className="section-subtitle mt-6 mx-auto">
        Bu bölüm yakında yayına alınacak. Lütfen bekleyin.
      </p>
    </section>
  )
}

// ── Real pages ──────────────────────────────────────────────────────
function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
    </>
  )
}
function AboutPage()         { return <ComingSoon title="Hakkımızda"   /> }
function ServicesPage()      { return <ComingSoon title="Hizmetler"    /> }
function CableBreakingPage() { return <ComingSoon title="Kablo Kırma"  /> }
function ContactPage()       { return <ComingSoon title="İletişim"     /> }
function NotFoundPage()      { return <ComingSoon title="404 — Sayfa Bulunamadı" /> }

// ── App ─────────────────────────────────────────────────────────────
function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route element={<Layout><HomePage /></Layout>}                path="/" />
          <Route element={<Layout><AboutPage /></Layout>}               path="/hakkimizda" />
          <Route element={<Layout><ServicesPage /></Layout>}            path="/hizmetler" />
          <Route element={<Layout><CableBreakingPage /></Layout>}       path="/kablo-kirma" />
          <Route element={<Layout><ContactPage /></Layout>}             path="/iletisim" />
          <Route element={<Layout><NotFoundPage /></Layout>}            path="*" />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
