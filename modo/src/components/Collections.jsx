// Collections secton
// and move up slightly.
//
// We use:
// - useRef to track the section's position
// - useScroll from framer-motion to track scroll progress
// - useTransform to convert scroll position into card transforms
//
// This is an advanced technique but I'll explain it step by step!
// ============================================================

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './Collections.css'

function Collections() {
  // Create a reference to the section element
  const sectionRef = useRef(null)

  // useScroll tracks how much the user has scrolled
  // target: sectionRef means "track scrolling relative to this section"
  // offset: ["start start", "end end"] means:
  //   - start tracking when the section TOP hits the viewport TOP
  //   - stop tracking when the section BOTTOM hits the viewport BOTTOM
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  })

  // Collection data
  const collections = [
    {
      id: 1,
      year: '2019-2024',
      title: 'Geometric Abstractions',
      description: 'A stunning collection of geometric abstract works exploring the intersection of mathematics and artistic expression.',
      image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800&h=500&fit=crop'
    },
    {
      id: 2,
      year: '2015-2023',
      title: 'Color Field Explorations',
      description: 'Vibrant large-scale paintings that celebrate the emotional power of color and spontaneous gesture.',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=500&fit=crop'
    },
    {
      id: 3,
      year: '2008-2024',
      title: 'Modern Sculptures',
      description: 'An exceptional array of contemporary sculptures in bronze, stone, and mixed media from international artists.',
      image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800&h=500&fit=crop'
    },
    {
      id: 4,
      year: '2012-2024',
      title: 'Photographic Visions',
      description: 'Large-format contemporary photography capturing landscapes, portraits, and conceptual narratives.',
      image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800&h=500&fit=crop'
    }
  ]

  return (
    // Attach the ref so useScroll knows which section to track
    <section className="collections" id="collections" ref={sectionRef}>
      <div className="collections-content">
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Permanent Collections
        </motion.span>

        <motion.h2 
          className="section-headline"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Curated Masterpieces
        </motion.h2>

        {/* Stack container - holds all cards */}
        <div className="collections-stack">
          {collections.map((collection, index) => (
            <CollectionCard 
              key={collection.id}
              collection={collection}
              index={index}
              totalCards={collections.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// CollectionCard - Individual card with scroll-based animation
// ============================================================
// This is where the magic happens! We use useTransform to convert
// scroll progress (0 to 1) into card positions and scales.
// ============================================================
function CollectionCard({ collection, index, totalCards, scrollYProgress }) {
  // Calculate the scroll range for THIS card
  // Each card gets an equal portion of the scroll progress
  // Card 0: 0% to 25%, Card 1: 25% to 50%, etc.
  const cardStart = index / totalCards
  const cardEnd = (index + 1) / totalCards

  // useTransform takes:
  // 1. The value to track (scrollYProgress)
  // 2. Input range (when scroll is at X%)
  // 3. Output range (the value should be Y)

  // Transform for vertical position
  // When scroll is at cardStart, y = 0 (in position)
  // When scroll is at cardEnd, y = -20 * index (move up based on card index)
  const y = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [0, -20 * index]
  )

  // Transform for scale
  // Active card: scale 1, Previous cards: slightly smaller
  const scale = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [1, 1 - (index * 0.05)]
  )

  // Transform for opacity
  // Active card: fully visible, Previous cards: slightly faded
  const opacity = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [1, index === totalCards - 1 ? 1 : 0.7]
  )

  // Transform for z-index (stacking order)
  // Higher index = higher z-index = on top
  const zIndex = totalCards - index

  return (
    // motion.div uses the transforms we defined above
    // style={{ y, scale, opacity, zIndex }} applies all transforms
    <motion.div 
      className="collection-card"
      style={{ 
        y,           // Vertical position from useTransform
        scale,       // Size from useTransform
        opacity,     // Visibility from useTransform
        zIndex       // Stacking order
      }}
    >
      {/* Left side - Image */}
      <div className="collection-image">
        <img src={collection.image} alt={collection.title} />
      </div>

      {/* Right side - Info */}
      <div className="collection-info">
        <span className="collection-year">{collection.year}</span>
        <h3 className="collection-title">{collection.title}</h3>
        <p className="collection-description">{collection.description}</p>
        <button className="btn btn-light">Explore Collection</button>
      </div>
    </motion.div>
  )
}

export default Collections
