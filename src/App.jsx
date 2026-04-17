import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<div className="min-h-screen bg-industrial-900 text-white flex items-center justify-center">
            <h1 className="font-heading text-6xl text-accent-orange">Bıyık Metal Hurdacılık</h1>
          </div>} />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
