// About compnent

// Imprts
import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import './About.css'

function About() {
  // Stats
  const statsRef = useRef(null)

  // View
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 })

  // Data
  const stats = [
    { value: 37, suffix: '', label: 'Years of Excellence' },
    { value: 250, suffix: '+', label: 'Exhibitions Curated' },
    { value: 500, suffix: '+', label: 'Artists Represented' },
    { value: 50, suffix: 'K+', label: 'Annual Visitors' }
  ]

  return (
    <section className="about" id="about">
      <div className="about-content">
        {/* Label */}
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Established 1987
        </motion.span>

        {/* Headline */}
        <motion.h2 
          className="about-headline"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A Legacy of Artistic Excellence
        </motion.h2>

        {/* Desc */}
        <motion.p 
          className="about-description"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          For over three decades, MODO Gallery has been at the forefront of 
          contemporary art, providing a platform for visionary artists to challenge 
          perceptions and inspire dialogue. Our commitment to excellence has made 
          us a destination for collectors, curators, and art enthusiasts from around 
          the world.
        </motion.p>

        {/* Grid */}
        <div className="about-gallery">
          {/* Col 1 */}
          <GalleryColumn 
            images={[
              { src: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=500&fit=crop', label: 'Main Hall' },
              { src: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=400&h=500&fit=crop', label: 'Sculpture Garden' }
            ]}
            offset={0}
          />

          {/* Col 2 */}
          <GalleryColumn 
            images={[
              { src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=500&fit=crop', label: 'Installation View' },
              { src: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&h=500&fit=crop', label: 'Contemporary Works' }
            ]}
            offset="4rem"
          />

          {/* Col 3 */}
          <GalleryColumn 
            images={[
              { src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop', label: 'Artwork Detail' },
              { src: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=500&fit=crop', label: 'Opening Night' }
            ]}
            offset="2rem"
          />
        </div>

        {/* Bottom text */}
        <motion.p 
          className="about-bottom-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          We believe art has the power to transform spaces, minds, and societies. 
          Every exhibition we curate is a carefully crafted journey that invites 
          viewers to see the world through new eyes.
        </motion.p>

        {/* Stats secton */}
        {/* Ref */}
        <div className="about-stats" ref={statsRef}>
          {stats.map((stat, index) => (
            <StatItem 
              key={index} 
              value={stat.value} 
              suffix={stat.suffix}
              label={stat.label}
              inView={statsInView}  // Pass view
              delay={index * 0.15}  // Delay
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// GalleryColumn - A reusable sub-component for image columns
// ============================================================
// We create this as a separate component because it's used 3 times.
// This follows the DRY principle: Don't Repeat Yourself.
// ============================================================
function GalleryColumn({ images, offset }) {
  return (
    <motion.div 
      className="gallery-column"
      style={{ marginTop: offset }}  // Apply the vertical offset
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {images.map((image, index) => (
        <div className="gallery-item" key={index}>
          <img src={image.src} alt={image.label} />
          <span className="gallery-label">{image.label}</span>
        </div>
      ))}
    </motion.div>
  )
}

// ============================================================
// StatItem - A reusable component for animated statistics
// ============================================================
// This component counts up from 0 to the target number when it 
// scrolls into view. It uses useState to track the current number
// and useEffect to run the counting animation.
// ============================================================
function StatItem({ value, suffix, label, inView, delay }) {
  // count stores the current displayed number
  // It starts at 0 and animates up to 'value'
  const [count, setCount] = useState(0)

  // useEffect runs when 'inView' changes (when it becomes true)
  useEffect(() => {
    // Only start counting if the element is in view
    if (!inView) return

    // Wait for the delay before starting
    const timeout = setTimeout(() => {
      // Animation duration: 2000ms (2 seconds)
      const duration = 2000
      // Number of steps in the animation
      const steps = 60
      // How much to add each step
      const increment = value / steps
      // Time between each step
      const stepTime = duration / steps

      let current = 0

      // setInterval runs a function repeatedly at fixed intervals
      const timer = setInterval(() => {
        current += increment

        // If we've reached or passed the target, set to final value and stop
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          // Otherwise, update the displayed count
          setCount(Math.floor(current))
        }
      }, stepTime)

      // Cleanup: stop the timer if the component unmounts
      return () => clearInterval(timer)
    }, delay * 1000)  // Convert delay from seconds to milliseconds

    // Cleanup: clear the timeout if component unmounts
    return () => clearTimeout(timeout)
  }, [inView, value, delay])  // Dependencies: re-run if these change

  return (
    <motion.div 
      className="stat-item"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}  // Only animate when in view
      transition={{ duration: 0.6, delay }}
    >
      <span className="stat-value">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </motion.div>
  )
}

export default About
