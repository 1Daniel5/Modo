// Exhibitions secton
//
// We use framer-motion for:
// - Staggered card animations (cards appear one by one)
// - Hover effects (cards lift up when hovered)
//
// The data is stored in an array of objects, which makes it easy
// to add, remove, or modify exhibitions without touching the JSX.
// ============================================================

import { motion } from 'framer-motion'
import './Exhibitions.css'

function Exhibitions() {
  // Exhibition data stored as an array of objects
  // This is called "data-driven" - the UI is built from data
  // If you want to add a new exhibition, just add an object here!
  const exhibitions = [
    {
      id: 1,
      title: 'Fiery Visions: Abstract Expressions',
      date: 'Through March 15, 2025',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Faces of the Silent Era',
      date: 'Through February 28, 2025',
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Lumina Echoes: Digital Dreams',
      date: 'Through April 30, 2025',
      image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Surrealist Sculptures',
      date: 'Through May 20, 2025',
      image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800&h=600&fit=crop'
    }
  ]

  // Container animation variant - controls stagger timing
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15  // Each card appears 0.15s after the previous
      }
    }
  }

  // Individual card animation variant
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50  // Start 50px below
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  return (
    <section className="exhibitions" id="exhibitions">
      <div className="exhibitions-content">
        {/* Section label */}
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Current Exhibitions
        </motion.span>

        {/* Section headline */}
        <motion.h2 
          className="section-headline"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          On View Now
        </motion.h2>

        {/* Grid of exhibition cards */}
        {/* variants={containerVariants} applies the stagger effect */}
        <motion.div 
          className="exhibitions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Map over the exhibitions array to create cards */}
          {/* .map() transforms each item in the array into JSX */}
          {exhibitions.map((exhibition, index) => (
            <motion.div 
              className="exhibition-card"
              key={exhibition.id}  // React needs a unique key for list items
              variants={cardVariants}
              // whileHover adds animation when mouse is over the element
              whileHover={{ 
                y: -10,  // Move up 10px
                transition: { duration: 0.3 }
              }}
            >
              {/* Image container with overflow hidden for zoom effect */}
              <div className="exhibition-image">
                <img src={exhibition.image} alt={exhibition.title} />
              </div>

              {/* Info section below the image */}
              <div className="exhibition-info">
                <h3 className="exhibition-title">{exhibition.title}</h3>
                <p className="exhibition-date">{exhibition.date}</p>
                <button className="btn btn-outline">View Exhibition</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Exhibitions
