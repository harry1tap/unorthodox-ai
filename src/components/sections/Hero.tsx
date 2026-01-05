'use client'

import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Check } from 'lucide-react'

export function Hero() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-deep-space pt-20">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-50/30 to-white" />

      {/* Content Layer */}
      <Container className="relative z-10">
        <div className="py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* LEFT: Content */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 rounded-full frosted-glass px-4 py-2 mb-8 border border-indigo-200"
              >
                <Zap className="w-4 h-4 text-indigo-600 animate-pulse" />
                <span className="text-sm font-medium text-indigo-600">
                  Next-Generation Voice & Text AI
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6"
              >
                <span className="gradient-text-modern">Meet Emily,</span>
                <span className="text-gray-900 block mt-2">an AI Sales Agent</span>
              </motion.h1>

              {/* Bullet points with checkmarks */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 mb-10"
              >
                {[
                  'Instantly engaging new leads that come in through webforms or paid ads',
                  'Answering customer questions with consistency and reliability',
                  'Booking appointments with qualified leads directly to your calendar',
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <Button
                  size="lg"
                  onClick={() => handleScroll('#contact')}
                  className="shadow-modern hover:scale-105 transition-all bg-gradient-to-r from-indigo-500 to-violet-500"
                >
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => handleScroll('#services')}
                >
                  Book Discovery Call
                </Button>
              </motion.div>
            </div>

            {/* RIGHT: AI Character Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="relative">
                {/* AI Character Image */}
                <div className="relative z-10">
                  <img
                    src="/images/ai-character-hero.png"
                    alt="Professional AI Assistant"
                    className="w-full max-w-lg h-auto object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats with counter animations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            <motion.div
              className="card-modern p-6 border-indigo-500/20"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text-modern mb-2 animate-count-up">
                24/7
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Always Available</div>
            </motion.div>
            <motion.div
              className="card-modern p-6 border-violet-500/20"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text-modern mb-2 animate-count-up">
                70%
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Cost Reduction</div>
            </motion.div>
            <motion.div
              className="card-modern p-6 border-indigo-500/20"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text-modern mb-2 animate-count-up">
                &lt;1s
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">Response Time</div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
