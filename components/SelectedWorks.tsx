'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

interface Project {
  id: number
  title: string
  category: string
  image: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Coffee Shop Rebrand',
    category: 'Identity',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55c?w=800&q=80',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    id: 3,
    title: 'Tech Startup Branding',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1561070791-2526d93794bc?w=800&q=80',
  },
  {
    id: 4,
    title: 'Social Media Campaign',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80',
  },
  {
    id: 5,
    title: 'Mobile App Design',
    category: 'UI/UX Design',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
  },
  {
    id: 6,
    title: 'Restaurant Branding',
    category: 'Identity',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  },
]

export default function SelectedWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section
        id="work"
        ref={sectionRef}
        className="min-h-screen py-24 px-6 sm:px-8 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold mb-16">
            Selected Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{ y }}
                className="relative group cursor-hover overflow-hidden rounded-lg aspect-[4/5]"
              >
                <div className="absolute inset-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent flex items-end p-6"
                >
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-neon-green font-medium">
                      {project.category}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
  )
}
