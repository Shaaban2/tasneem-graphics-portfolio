'use client'

import { motion } from 'framer-motion'

export default function VibeMarquee() {
  const items = [
    'BRANDING',
    'UI/UX DESIGN',
    'ILLUSTRATION',
    'STRATEGY',
    'BRANDING',
    'UI/UX DESIGN',
    'ILLUSTRATION',
    'STRATEGY',
  ]

  return (
    <section className="py-12 overflow-hidden bg-dark-grey/50">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -50 * 16],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 20,
            ease: 'linear',
          },
        }}
      >
        {items.map((item, index) => (
          <motion.span
            key={index}
            whileHover={{ color: '#39ff14', scale: 1.1 }}
            className="text-6xl sm:text-7xl md:text-8xl font-heading font-bold mx-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-light-grey"
            style={{
              WebkitTextStroke: '2px #ffffff',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {item} •
          </motion.span>
        ))}
      </motion.div>
    </section>
  )
}
