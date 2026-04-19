import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Layout from './components/layout/Layout'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import AboutPreviewSection from './components/sections/AboutPreviewSection'
import SEO from './components/ui/SEO'

// Lazy loaded pages for performance optimization
const CableBreakingPage = React.lazy(() => import('./pages/CableBreakingPage'))
const AboutPage = React.lazy(() => import('./pages/AboutPage'))
const ContactPage = React.lazy(() => import('./pages/ContactPage'))

// ── Placeholder pages (will be replaced step by step) ──────────────
function ComingSoon({ title }) {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center section-padding text-center">
      <span className="section-eyebrow mb-4">🔩 Bıyık Metal</span>
      <h1 className="section-title text-gradient-blue">{title}</h1>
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
      <SEO 
        title="Bıyık Metal | Hurda Alımı, Geri Dönüşüm ve Kablo Kırma"
        description="İstanbul hurdacı arayışınızda 15 yıllık tecrübemizle yanınızdayız. Kablo kırma, bakır, alüminyum ve demir hurda alımı en iyi fiyat garantisiyle."
      />
      <HeroSection />
      <ServicesSection />
      <AboutPreviewSection />
    </>
  )
}
function ServicesPage() {
  return (
    <>
      <SEO 
        title="Hizmetlerimiz"
        description="Bıyık Metal hurda alım satım, fabrika sökümü, kablo kırma ve metal geri dönüşüm hizmetleri."
      />
      <div className="pt-24 lg:pt-32 pb-12">
        <ServicesSection />
      </div>
    </>
  )
}
function NotFoundPage()      { return <ComingSoon title="404 — Sayfa Bulunamadı" /> }

// ── Page Loader ─────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-slate-200 border-t-primary-blue rounded-full animate-spin"></div>
    </div>
  )
}

// ── App ─────────────────────────────────────────────────────────────
function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route element={<Layout><HomePage /></Layout>}                path="/" />
          <Route element={<Layout><Suspense fallback={<PageLoader />}><AboutPage /></Suspense></Layout>}               path="/hakkimizda" />
          <Route element={<Layout><ServicesPage /></Layout>}            path="/hizmetler" />
          <Route element={<Layout><Suspense fallback={<PageLoader />}><CableBreakingPage /></Suspense></Layout>}       path="/kablo-kirma" />
          <Route element={<Layout><Suspense fallback={<PageLoader />}><ContactPage /></Suspense></Layout>}             path="/iletisim" />
          <Route element={<Layout><NotFoundPage /></Layout>}            path="*" />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
