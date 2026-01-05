'use client'

import { Container } from '@/components/ui/Container'
import { SoundWave } from '@/components/effects/SoundWave'
import { socialLinks, siteConfig } from '@/config/site'
import { motion } from 'framer-motion'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-deep-space border-t-2 border-slate-200/50 overflow-hidden">

      <Container className="relative z-10">
        <div className="py-12">
          {/* Sound wave decoration */}
          <div className="w-64 h-16 mx-auto mb-8 opacity-30">
            <SoundWave bars={20} color="#6366f1" />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Logo and Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <h3 className="text-xl font-bold gradient-text-modern mb-2">Unorthodox AI</h3>
              <p className="text-gray-600 text-sm max-w-md">
                Transform your business with cutting-edge Voice AI solutions.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center space-x-6"
            >
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-indigo-600 transition-all duration-200 hover:drop-shadow-[0_0_10px_rgba(99,102,241,0.3)] hover:scale-110"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent" />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-gray-500">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Built with cutting-edge Voice AI technology
            </p>
          </motion.div>
        </div>
      </Container>
    </footer>
  )
}
