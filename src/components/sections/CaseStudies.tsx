'use client'

import { Container } from '@/components/ui/Container'
import { Card } from '@/components/ui/Card'
import { SoundWave } from '@/components/effects/SoundWave'
import { caseStudies } from '@/config/caseStudies'
import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24 md:py-32 bg-deep-space overflow-hidden">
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
            <TrendingUp className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">Proven Results</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gray-900">Success </span>
            <span className="gradient-text-modern">Stories</span>
          </h2>

          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Real-world results from businesses that transformed their operations with intelligent
            voice and text AI solutions.
          </p>

          {/* Sound wave decoration */}
          <div className="w-64 h-16 mx-auto">
            <SoundWave bars={20} color="#6366f1" />
          </div>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {caseStudies.map((study, index) => {
            const Icon = study.icon
            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover variant="gradient-border" className="h-full flex flex-col">
                  {/* Company Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-modern">
                          <Icon className="w-6 h-6 text-gray-900" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{study.company}</h3>
                          <p className="text-sm text-indigo-600">{study.industry}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Challenge */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Challenge
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{study.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">
                      Solution
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{study.solution}</p>
                  </div>

                  {/* Metrics */}
                  <div className="mt-auto pt-6 border-t border-slate-200">
                    <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4">
                      Key Results
                    </h4>
                    <div className="grid grid-cols-3 gap-4">
                      {study.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-2xl md:text-3xl font-bold gradient-text-modern mb-1"
                          >
                            {metric.value}
                          </motion.div>
                          <div className="text-xs text-gray-600">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <blockquote className="text-sm text-gray-700 italic mb-3">
                      "{study.testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500" />
                      <div>
                        <div className="text-sm font-semibold text-gray-900">
                          {study.testimonial.author}
                        </div>
                        <div className="text-xs text-gray-600">{study.testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <div className="inline-flex flex-col items-center glass-modern rounded-2xl p-8 border-slate-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-700 mb-6 max-w-md">
              Join innovative companies achieving exceptional results with voice and text AI solutions.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  const headerOffset = 80
                  const elementPosition = element.getBoundingClientRect().top
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                }
              }}
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 text-gray-900 font-semibold shadow-modern hover:scale-105 transition-all"
            >
              Get Your Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
