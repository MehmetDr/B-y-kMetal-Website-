import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Layout — Navbar + main content + Footer
 * All pages are wrapped with this component.
 */
export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-industrial-900">
      <Navbar />
      <main id="main-content" className="flex-1 pt-[72px]">
        {children}
      </main>
      <Footer />
    </div>
  )
}
