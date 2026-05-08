// Visit secton
// - A "Get Directions" button
// - 4 info cards with CSS-only icons (no SVGs!)
//
// The icons are created using pure CSS shapes:
// - Location pin: circle + rotated square
// - Clock: circle + lines
// - Calendar: rectangles
// - Ticket: rectangle + circles
// ============================================================

import { motion } from 'framer-motion'
import './Visit.css'

function Visit() {
  // Info cards data
  const infoCards = [
    {
      id: 1,
      icon: 'location',
      title: 'Location',
      content: `547 W 25th Street
New York, NY 10001`
    },
    {
      id: 2,
      icon: 'clock',
      title: 'Opening Hours',
      content: `Tue - Sat: 10AM - 6PM
Sunday: 12PM - 5PM`
    },
    {
      id: 3,
      icon: 'calendar',
      title: 'Private Tours',
      content: `Available by appointment
Contact us to schedule`
    },
    {
      id: 4,
      icon: 'ticket',
      title: 'Admission',
      content: `General: $15
Members: Free`
    }
  ]

  // Animation variants for staggered card appearance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  return (
    <section className="visit" id="visit">
      <div className="visit-content">
        <motion.span 
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Plan Your Visit
        </motion.span>

        <motion.h2 
          className="section-headline"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Experience Art<br />In Person
        </motion.h2>

        <motion.p 
          className="visit-description"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We welcome art lovers from around the world to experience our exhibitions. 
          Whether you're a seasoned collector or a curious first-time visitor, 
          our gallery offers an inspiring journey through contemporary art.
        </motion.p>

        <motion.button 
          className="btn btn-primary"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ scale: 1.05 }}  // Slightly grow on hover
          whileTap={{ scale: 0.95 }}     // Slightly shrink when clicked
        >
          Get Directions
        </motion.button>

        {/* Info cards grid */}
        <motion.div 
          className="info-cards"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {infoCards.map((card) => (
            <motion.div 
              className="info-card"
              key={card.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}  // Lift up on hover
            >
              {/* Render the appropriate CSS icon */}
              <div className="info-icon">
                {card.icon === 'location' && <LocationIcon />}
                {card.icon === 'clock' && <ClockIcon />}
                {card.icon === 'calendar' && <CalendarIcon />}
                {card.icon === 'ticket' && <TicketIcon />}
              </div>

              <h4 className="info-title">{card.title}</h4>
              {/* Split content by newline and render as separate lines */}
              <p className="info-content">
                {card.content.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < card.content.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ============================================================
// CSS-ONLY ICON COMPONENTS
// These icons are built with HTML divs and CSS, no SVGs!
// ============================================================

// Location Pin Icon
// Made of: a circle (pin head) + a rotated square (pin body)
function LocationIcon() {
  return (
    <div className="icon-location">
      <div className="pin-head"></div>
      <div className="pin-body"></div>
    </div>
  )
}

// Clock Icon
// Made of: a circle (face) + two lines (hands)
function ClockIcon() {
  return (
    <div className="icon-clock">
      <div className="clock-face">
        <div className="clock-hand hour"></div>
        <div className="clock-hand minute"></div>
      </div>
    </div>
  )
}

// Calendar Icon
// Made of: rectangles and pseudo-elements
function CalendarIcon() {
  return (
    <div className="icon-calendar">
      <div className="calendar-top"></div>
      <div className="calendar-body"></div>
    </div>
  )
}

// Ticket Icon
// Made of: a rectangle + two circles (notches)
function TicketIcon() {
  return (
    <div className="icon-ticket">
      <div className="ticket-body"></div>
      <div className="ticket-notch left"></div>
      <div className="ticket-notch right"></div>
    </div>
  )
}

export default Visit
