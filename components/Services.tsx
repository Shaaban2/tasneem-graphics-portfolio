'use client'

import { motion } from 'framer-motion'
import { Palette, Monitor, Brush } from 'lucide-react'

const services = [
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Logo, Color, Typography',
    details:
      'Complete visual identity systems that capture your brand essence and resonate with your target audience.',
  },
  {
    icon: Monitor,
    title: 'UI/UX Design',
    description: 'Websites, Apps, Dashboards',
    details:
      'User-centered designs that combine beautiful aesthetics with intuitive functionality for seamless experiences.',
  },
  {
    icon: Brush,
    title: 'Illustration',
    description: 'Marketing Art, Icons, Social Media',
    details:
      'Custom illustrations and graphics that bring your brand story to life across all marketing channels.',
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="min-h-screen py-24 px-6 sm:px-8 lg:px-12 bg-dark-grey/30"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold mb-16">
          What I Do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative group bg-dark-bg p-8 rounded-lg border-2 border-transparent hover:border-neon-green transition-all duration-300"
              >
                <div className="mb-6">
                  <Icon
                    size={48}
                    className="text-neon-green mb-4 group-hover:scale-110 transition-transform"
                  />
                </div>
                <h3 className="font-heading text-3xl font-bold mb-2">
                  {service.title}
                </h3>
                <p className="text-neon-green font-medium mb-4">
                  {service.description}
                </p>
                <p className="text-light-grey leading-relaxed">
                  {service.details}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
