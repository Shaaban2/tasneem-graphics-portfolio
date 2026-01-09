'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-6 sm:px-8 lg:px-12 flex items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
      >
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"
              alt="Tasneem"
              fill
              className="object-cover"
            />
            <motion.div
              whileHover={{
                boxShadow: '0 0 40px rgba(57, 255, 20, 0.5)',
                filter: 'brightness(1.1)',
              }}
              className="absolute inset-0 border-2 border-neon-green/0 hover:border-neon-green/50 transition-all duration-300"
            />
          </div>
          {/* Glitch effect overlay */}
          <motion.div
            animate={{
              clipPath: [
                'inset(0 0 0 0)',
                'inset(20% 0 60% 0)',
                'inset(0 0 0 0)',
              ],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              repeatDelay: 3,
            }}
            className="absolute inset-0 bg-neon-green/10 pointer-events-none"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold">
            About Me
          </h2>
          <p className="text-xl sm:text-2xl text-light-grey leading-relaxed">
            I'm <span className="text-neon-green font-semibold">Tasneem</span>.
            I bridge the gap between 'Corporate Professional' and 'Creative
            Playfulness.'
          </p>
          <p className="text-lg sm:text-xl text-light-grey leading-relaxed">
            I help small businesses look like industry leaders. Through
            strategic design thinking and bold visual execution, I transform
            brands from overlooked to unforgettable.
          </p>
          <p className="text-lg sm:text-xl text-light-grey leading-relaxed">
            Every project is a chance to blend structure with soul, creating
            designs that not only look stunning but drive real business results.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
