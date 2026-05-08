// Main App compnent

// Import useEffect
import { useEffect } from 'react'

// Import Lenis
import Lenis from 'lenis'

// Import components
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Exhibitions from './components/Exhibitions'
import Collections from './components/Collections'
import Testimonials from './components/Testimonials'
import Visit from './components/Visit'
import Footer from './components/Footer'

// App function
function App() {

  // Setup Lenis
  useEffect(() => {
    // Create Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    // Raf loop
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    // Start loop
    requestAnimationFrame(raf)

    // Cleanup
    return () => {
      lenis.destroy()
    }
  }, [])  // Run once

  // Return JSX
  return (
    <div className="app">
      {/* Navigation */}
      <Navigation />

      {/* Hero */}
      <Hero />

      {/* About */}
      <About />

      {/* Exhibitions */}
      <Exhibitions />

      {/* Collections */}
      <Collections />

      {/* Testimonials */}
      <Testimonials />

      {/* Visit */}
      <Visit />

      {/* Footer */}
      <Footer />
    </div>
  )
}

// Export App
export default App
