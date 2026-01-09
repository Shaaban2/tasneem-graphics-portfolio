'use client'

import { motion } from 'framer-motion'
import { Linkedin, Instagram, Mail } from 'lucide-react'

// Behance icon component matching lucide-react interface
const Behance = ({ size = 24, className = '' }: { size?: number; className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.637 1.711 5.052 4.108.154.644.195 1.497.195 2.207h-8.219c.178 2.893 2.445 3.635 4.018 3.635 1.9 0 2.956-1.085 3.153-2.621h5.272zm-7.419-8.376c-1.207 0-2.266.528-2.681 1.259h-5.021c-.216-1.618.461-2.794 1.533-3.633 1.239-1.11 2.936-1.367 4.177-1.367 2.622 0 4.877.983 5.682 2.674.273.728.273 1.457.273 2.187 0 .216-.024.432-.024.648-.024.216-.048.432-.048.648-.024.216-.048.432-.096.648-.144.72-.192 1.44-.48 2.16h-3.393zm-8.307 7.376c.533 1.11 1.776 2.16 4.028 2.16 2.513 0 4.566-1.08 5.338-2.64h-9.366zm-9.586 3.16h-6.466v-14.894h2.767v5.888h3.699v-5.888h2.767v14.894h-2.767v-6.508h-3.699v6.508h-2.767z"/>
  </svg>
)

export default function Contact() {
  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Behance, href: '#', label: 'Behance' },
  ]

  return (
    <footer
      id="contact"
      className="min-h-screen py-24 px-6 sm:px-8 lg:px-12 bg-dark-grey/30 flex items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center w-full"
      >
        <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold mb-8">
          Ready to stand out?
        </h2>

        <motion.a
          href="mailto:tasneem@example.com"
          whileHover={{ scale: 1.05, color: '#39ff14' }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl text-white hover:text-neon-green transition-colors mb-12 group"
        >
          <Mail size={32} className="group-hover:scale-110 transition-transform" />
          tasneem@example.com
        </motion.a>

        <div className="flex justify-center items-center gap-8 mb-16">
          {socialLinks.map((social, index) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-neon-green transition-colors"
                aria-label={social.label}
              >
                <Icon size={32} />
              </motion.a>
            )
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-light-grey text-sm sm:text-base"
        >
          © 2025 Tasneem's Graphics. All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  )
}
