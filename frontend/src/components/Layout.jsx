// ═══════════════════════════════════════════
// src/components/Layout.jsx
// Wraps all pages with Navbar + Footer
// ═══════════════════════════════════════════

import Navbar from './Navbar'
import Footer from './Footer'

// children = Whatever page content is inside
// Like Django's {% block content %}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-900
                    flex flex-col">

      {/* Navbar at top of every page */}
      <Navbar />

      {/* Page content — changes per page */}
      {/* flex-1 = takes remaining space */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer at bottom of every page */}
      <Footer />

    </div>
  )
}

export default Layout