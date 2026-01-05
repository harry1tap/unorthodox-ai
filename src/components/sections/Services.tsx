'use client'

import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SoundWave } from '@/components/effects/SoundWave'
import { services } from '@/config/services'
import { Check, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="services" className="relative py-16 md:py-24 lg:py-32 bg-deep-space overflow-hidden">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-50/30 to-white" />

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 rounded-full frosted-glass px-4 py-2 mb-6 border border-indigo-200">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">Our Solutions</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gray-900">Our </span>
            <span className="gradient-text-modern">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-8">
            Comprehensive AI solutions tailored to your business needs—voice-first with text options available
          </p>

          {/* Sound wave decoration */}
          <div className="w-64 h-16 mx-auto">
            <SoundWave bars={20} color="#6366f1" />
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Card hover variant="gradient-border" className="h-full flex flex-col">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-modern mb-4">
                  <service.icon className="w-7 h-7 text-gray-900" />
                </div>

                {/* Service Name */}
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {service.name}
                </h3>

                {/* Description */}
                <p className="text-gray-700 mb-4 flex-grow">
                  {service.description}
                </p>

                {/* Benefits List */}
                <ul className="space-y-2 pt-4 border-t border-slate-200">
                  {service.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <Check className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
