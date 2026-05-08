// Hero compnent - main secton with title and pic

import { motion } from 'framer-motion'
import './Hero.css'

function Hero() {
  // Anamation settings

  // Contaner animation
  const containerVariants = {
    // Hidden state
    hidden: { opacity: 0 },
    // Visible state
    visible: {
      opacity: 1,
      transition: {
        // Stagger kids
        staggerChildren: 0.2,
        // Delay start
        delayChildren: 0.3
      }
    }
  }

  // Item animation
  const itemVariants = {
    hidden: { 
      opacity: 0,
      y: 30
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  // Float anamation for image
  const floatVariants = {
    initial: { y: 0 },
    animate: {
      y: [-20, 0, -20],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }

  return (
    // Hero section
    <section className="hero" id="hero">
      <div className="hero-content">
        {/* Text side */}
        <motion.div 
          className="hero-text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Big title */}
          <motion.h1 className="hero-title" variants={itemVariants}>
            <span className="hero-title-left">MODO</span>
            <span className="hero-title-right">GALLERY</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p className="hero-tagline" variants={itemVariants}>
            Where contemporary art meets timeless vision
          </motion.p>
        </motion.div>

        {/* Image side */}
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        >
          {/* NYC badge */}
          <span className="hero-badge">New York City</span>

          {/* Sculpture image */}
          <motion.img 
            src="https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=600&h=800&fit=crop"
            alt="Abstract ceramic sculpture with gold accents"
            className="hero-image"
            variants={floatVariants}
            initial="initial"
            animate="animate"
          />

          {/* Est date */}
          <span className="hero-since">Est. 1987</span>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div 
        className="hero-footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <span className="hero-scroll-text">Scroll to explore</span>
        <span className="hero-email">
          hello@modogallery.com
        </span>
        <span className="hero-copyright">&copy; 2024 MODO Gallery</span>
      </motion.div>
    </section>
  )
}

export default Hero
