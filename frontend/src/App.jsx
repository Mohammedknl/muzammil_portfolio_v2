// ═══════════════════════════════════════════
// src/App.jsx
// Main app with all routes configured
// ═══════════════════════════════════════════

import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Layout wraps all pages
import Layout from './components/Layout'

// Import all pages
import Home       from './pages/Home'
import About      from './pages/About'
import Skills     from './pages/Skills'
import Experience from './pages/Experience'
import Projects   from './pages/Projects'
import Contact    from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      {/*
        Layout wraps ALL routes
        So Navbar & Footer appear on every page
      */}
      <Layout>
        <Routes>

          {/* Home page */}
          <Route path="/"           element={<Home />} />

          {/* About page */}
          <Route path="/about"      element={<About />} />

          {/* Skills page */}
          <Route path="/skills"     element={<Skills />} />

          {/* Experience page */}
          <Route path="/experience" element={<Experience />} />

          {/* Projects page */}
          <Route path="/projects"   element={<Projects />} />

          {/* Contact page */}
          <Route path="/contact"    element={<Contact />} />

          {/* 404 - catches all unknown routes */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex
                              flex-col items-center
                              justify-center gap-4">
                <h1 className="text-8xl font-black
                               gradient-text">
                  404
                </h1>
                <p className="text-slate-400 text-xl">
                  Page not found
                </p>
                <a href="/" className="btn-primary">
                  Back to Home
                </a>
              </div>
            }
          />

        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App