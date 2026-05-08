// Testimonials secton
// ============================================================

import { motion } from 'framer-motion'
import './Testimonials.css'

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-content">
        {/* Quote section */}
        <motion.div 
          className="testimonial-quote"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Quote mark using CSS/Unicode instead of SVG */}
          <div className="quote-icon">"</div>

          <p className="quote-text">
            MODO Gallery represents the pinnacle of curatorial excellence. 
            Their dedication to nurturing both emerging and established artists 
            creates an environment where true artistic innovation can flourish. 
            Every visit reveals something extraordinary.
          </p>
        </motion.div>

        {/* Author section */}
        <motion.div 
          className="testimonial-author"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
            alt="Victoria Ashford"
            className="author-image"
          />
          <div className="author-info">
            <span className="author-name">Victoria Ashford</span>
            <span className="author-title">Chief Curator, Metropolitan Museum of Art</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
