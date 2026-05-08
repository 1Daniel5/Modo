// Navigation compnent

// Import hooks
import { useState, useEffect } from 'react'

// Import motion
import { motion } from 'framer-motion'

// Import the CSS file specifically for this component
import './Navigation.css'

function Navigation() {
  // useState creates a "state variable" called scrolled
  // scrolled starts as false (user hasn't scrolled yet)
  // setScrolled is a function to update scrolled
  // Think: const [currentValue, functionToChangeIt] = useState(startingValue)
  const [scrolled, setScrolled] = useState(false)

  // useEffect runs side effects - things that aren't directly about rendering
  // Here we want to listen for scroll events on the window
  useEffect(() => {
    // This function runs every time the user scrolls
    const handleScroll = () => {
      // window.scrollY tells us how many pixels the user has scrolled down
      // If they've scrolled more than 100 pixels, set scrolled to true
      if (window.scrollY > 100) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    // Add the scroll listener to the window
    // 'scroll' is the event type, handleScroll is our function
    window.addEventListener('scroll', handleScroll)

    // Cleanup: remove the listener when this component unmounts
    // This prevents the function from running after the nav is gone
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, []) // Empty array = run once when component mounts

  // Function to handle smooth scrolling when clicking nav links
  const scrollToSection = (e, sectionId) => {
    e.preventDefault() // Stop the default jump behavior

    // Find the section element by its ID
    const element = document.getElementById(sectionId)

    if (element) {
      // Scroll to the element with an offset for the fixed nav bar
      // offsetTop gives the distance from the top of the page
      const offsetTop = element.offsetTop - 80 // 80px offset for the nav height

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth' // Native smooth scroll (Lenis enhances this)
      })
    }
  }

  return (
    // motion.nav is an animated <nav> element from framer-motion
    // initial={{ y: -100 }} means start 100px ABOVE the screen (hidden)
    // animate={{ y: 0 }} means slide down to normal position
    // transition={{ duration: 0.6 }} means the animation takes 0.6 seconds
    <motion.nav 
      className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Brand logo - split into two parts for styling */}
      <div className="nav-brand">
        <span className="nav-brand-left">MODO</span>
        <span className="nav-brand-right">GALLERY</span>
      </div>

      {/* Navigation links - middle section */}
      <ul className="nav-links">
        {/* Each li contains an anchor link that scrolls to a section */}
        <li>
          <a 
            href="#about" 
            className="nav-link"
            onClick={(e) => scrollToSection(e, 'about')}
          >
            About
          </a>
        </li>
        <li>
          <a 
            href="#exhibitions" 
            className="nav-link"
            onClick={(e) => scrollToSection(e, 'exhibitions')}
          >
            Exhibitions
          </a>
        </li>
        <li>
          <a 
            href="#collections" 
            className="nav-link"
            onClick={(e) => scrollToSection(e, 'collections')}
          >
            Collections
          </a>
        </li>
        <li>
          <a 
            href="#visit" 
            className="nav-link"
            onClick={(e) => scrollToSection(e, 'visit')}
          >
            Visit
          </a>
        </li>
      </ul>


    </motion.nav>
  )
}

export default Navigation
