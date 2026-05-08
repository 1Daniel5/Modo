// Footer compnent
// - Brand info with social links
// - Quick links column
// - Contact info column
// - Bottom bar with legal links
//
// We use CSS animations for the marquee (not JavaScript)
// and framer-motion for the fade-in effect.
// ============================================================

import { motion } from 'framer-motion'
import './Footer.css'

function Footer() {
  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Scrolling marquee banner */}
      <div className="footer-marquee">
        <div className="marquee-content">
          {/* We duplicate the text so it scrolls seamlessly */}
          <span>MODO GALLERY • CONTEMPORARY ART SPACE • NEW YORK CITY • EST. 1987 • WHERE ART MEETS VISION • </span>
          <span>MODO GALLERY • CONTEMPORARY ART SPACE • NEW YORK CITY • EST. 1987 • WHERE ART MEETS VISION • </span>
        </div>
      </div>

      {/* Main footer content */}
      <div className="footer-content">
        {/* Brand column - takes up 2/4 of the space */}
        <div className="footer-brand">
          <h3 className="footer-brand-name">MODO</h3>
          <p className="footer-brand-description">
            A premier contemporary art gallery in the heart of New York City, 
            dedicated to showcasing visionary artists and inspiring dialogue 
            through exceptional exhibitions.
          </p>
        </div>

        {/* Quick info column */}
        <div className="footer-info">
          <h4 className="footer-info-title">Gallery Info</h4>
          <p>Hours: Tue-Sat 10AM-6PM</p>
          <p>Sunday: 12PM-5PM</p>
          <p>Closed Mondays</p>
        </div>

        {/* Contact column */}
        <div className="footer-contact">
          <h4 className="footer-contact-title">Contact</h4>
          <p>547 W 25th Street<br />New York, NY 10001</p>
          <p>hello@modogallery.com<br />+1 (212) 555-0147</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p className="footer-copyright">&copy; 2024 MODO Gallery. All rights reserved.</p>
      </div>
    </motion.footer>
  )
}

export default Footer
