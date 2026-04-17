import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

// ── Design System Preview (temporary — will be replaced in Step 3+) ──
function DesignPreview() {
  return (
    <div className="min-h-screen bg-industrial-900 p-10 font-body">
      {/* Header */}
      <div className="container-custom mb-16">
        <span className="section-eyebrow">🔩 Bıyık Metal Hurdacılık</span>
        <h1 className="section-title mt-2">Design System Preview</h1>
        <div className="accent-line mt-4" />
        <p className="section-subtitle mt-4">
          Endüstriyel renk paleti, tipografi ve bileşen sistemi doğrulaması.
        </p>
      </div>

      <div className="container-custom space-y-16">

        {/* Colors */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Renk Paleti</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Industrial 950', bg: 'bg-industrial-950', text: '#0a0a0a' },
              { name: 'Industrial 900', bg: 'bg-industrial-900', text: '#141414' },
              { name: 'Industrial 800', bg: 'bg-industrial-800', text: '#1e1e1e' },
              { name: 'Industrial 700', bg: 'bg-industrial-700', text: '#2d2d2d' },
              { name: 'Metal 400',      bg: 'bg-metal-400',      text: '#94a3b8' },
              { name: 'Metal 300',      bg: 'bg-metal-300',      text: '#cbd5e1' },
              { name: 'Orange 500',     bg: 'bg-accent-orange',  text: '#f97316' },
              { name: 'Orange 600',     bg: 'bg-accent-orange-600', text: '#ea580c' },
              { name: 'Green 500',      bg: 'bg-accent-green',   text: '#22c55e' },
              { name: 'Green 600',      bg: 'bg-accent-green-600', text: '#16a34a' },
            ].map((c) => (
              <div key={c.name} className="flex flex-col gap-2">
                <div className={`${c.bg} h-16 rounded-xl border border-industrial-600`} />
                <span className="text-metal-400 text-xs font-mono">{c.name}</span>
                <span className="text-metal-500 text-xs font-mono">{c.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Tipografi</h2>
          <div className="space-y-4">
            <p className="font-heading text-display-2xl text-white">Bebas Neue — Display 2XL</p>
            <p className="font-heading text-display-xl text-gradient-orange">Display XL Turuncu</p>
            <p className="font-heading text-display-lg text-gradient-green">Display LG Yeşil</p>
            <p className="font-heading text-display-md text-metal-300">Display MD Metal</p>
            <p className="font-body text-xl font-bold text-white">Inter Bold — Gövde başlık</p>
            <p className="font-body text-base text-metal-400">Inter Regular — Ana gövde metni. Çevre dostu geri dönüşüm ve kablo kırma hizmetleri.</p>
            <p className="font-body text-sm text-metal-500">Inter Small — Alt metin ve etiketler</p>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Butonlar</h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary" id="btn-primary-preview">Teklif Al 🔥</button>
            <button className="btn-secondary" id="btn-secondary-preview">Daha Fazla Bilgi</button>
            <button className="btn-green" id="btn-green-preview">Geri Dönüşüm ♻</button>
            <button className="btn-ghost" id="btn-ghost-preview">İletişim</button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Rozetler</h2>
          <div className="flex flex-wrap gap-3">
            <span className="badge-orange">Kablo Kırma</span>
            <span className="badge-green">♻ Çevre Dostu</span>
            <span className="badge-metal">10+ Yıl Deneyim</span>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Kartlar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="card-industrial" id="card-preview-1">
              <div className="icon-box mb-4">🔧</div>
              <h3 className="font-heading text-2xl text-white">Kablo Kırma</h3>
              <p className="section-subtitle text-sm mt-2">En yüksek randıman ile bakır kablo işleme hizmeti.</p>
            </div>
            <div className="card-industrial" id="card-preview-2">
              <div className="icon-box-green mb-4">♻️</div>
              <h3 className="font-heading text-2xl text-white">Geri Dönüşüm</h3>
              <p className="section-subtitle text-sm mt-2">Çevre dostu hurda değerlendirme süreçleri.</p>
            </div>
            <div className="card-industrial" id="card-preview-3">
              <div className="icon-box mb-4">⚖️</div>
              <h3 className="font-heading text-2xl text-white">Hurda Alım</h3>
              <p className="section-subtitle text-sm mt-2">Piyasanın en iyi fiyatlarıyla anlık değerlendirme.</p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">İstatistikler</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: '10+', l: 'Yıl Deneyim' },
              { n: '500+', l: 'Ton İşlendi' },
              { n: '1200+', l: 'Mutlu Müşteri' },
              { n: '%98', l: 'Memnuniyet' },
            ].map(s => (
              <div key={s.l} className="stat-card" id={`stat-${s.l}`}>
                <span className="stat-number">{s.n}</span>
                <span className="stat-label">{s.l}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Form */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Form Elemanları</h2>
          <div className="max-w-md space-y-4">
            <div>
              <label className="label-industrial" htmlFor="preview-name">Ad Soyad</label>
              <input id="preview-name" type="text" placeholder="Örn: Ahmet Yılmaz" className="input-industrial" />
            </div>
            <div>
              <label className="label-industrial" htmlFor="preview-msg">Mesajınız</label>
              <textarea id="preview-msg" rows={4} placeholder="Nasıl yardımcı olabiliriz?" className="textarea-industrial" />
            </div>
            <button className="btn-primary w-full" id="form-submit-preview">Gönder</button>
          </div>
        </section>

        {/* Glassmorphism */}
        <section>
          <h2 className="font-heading text-3xl text-metal-300 mb-6 uppercase tracking-widest">Glassmorphism</h2>
          <div className="relative h-40 bg-gradient-orange rounded-2xl overflow-hidden">
            <div className="absolute inset-4 glass-dark rounded-xl flex items-center justify-center">
              <p className="font-heading text-2xl text-white">Glass Dark Overlay</p>
            </div>
          </div>
        </section>

        <div className="pb-10 text-center">
          <p className="text-metal-500 text-sm">
            ✅ Adım 2 tamamlandı — Tasarım sistemi doğrulandı
          </p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DesignPreview />} />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
