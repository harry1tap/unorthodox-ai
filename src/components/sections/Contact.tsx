'use client'

import { useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SoundWave } from '@/components/effects/SoundWave'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { CheckCircle, AlertCircle, Loader2, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [successMessage, setSuccessMessage] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      callbackRequested: false,
    },
  })

  const callbackRequested = watch('callbackRequested')

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message')
      }

      setSubmitStatus('success')
      setSuccessMessage(result.message || 'Message sent successfully!')
      reset()

      // Reset success message after 7 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
        setSuccessMessage('')
      }, 7000)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')

      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-32 bg-deep-space overflow-hidden">
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-50/30 to-white" />

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 rounded-full frosted-glass px-4 py-2 mb-6 border border-indigo-200">
              <Phone className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-600">Get in Touch</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="text-gray-900">Get </span>
              <span className="gradient-text-modern">Started Today</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-700 mb-8">
              Transform your business with voice and text AI solutions. We typically respond within 24
              hours.
            </p>

            {/* Sound wave decoration */}
            <div className="w-64 h-16 mx-auto">
              <SoundWave bars={20} color="#6366f1" />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-modern p-8 rounded-2xl border-slate-200"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <Input
                label="Name"
                id="name"
                placeholder="John Doe"
                required
                error={errors.name?.message}
                {...register('name')}
              />

              {/* Email */}
              <Input
                label="Email"
                id="email"
                type="email"
                placeholder="john@example.com"
                required
                error={errors.email?.message}
                {...register('email')}
              />

              {/* Phone */}
              <Input
                label="Phone"
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                error={errors.phone?.message}
                {...register('phone')}
              />

              {/* Service Interest */}
              <div className="w-full">
                <label
                  htmlFor="serviceInterest"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Service Interest <span className="ml-1 text-indigo-600">*</span>
                </label>
                <select
                  id="serviceInterest"
                  {...register('serviceInterest')}
                  className="w-full rounded-lg border border-slate-300 bg-white text-gray-900 px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select a service</option>
                  <option value="voice-agents">AI Agents (Voice & Text)</option>
                  <option value="automation">AI Automation (Voice & Text)</option>
                  <option value="integration">System Integration</option>
                  <option value="consultation">AI Strategy & Consulting</option>
                </select>
                {errors.serviceInterest && (
                  <p className="mt-1 text-sm text-red-400">{errors.serviceInterest.message}</p>
                )}
              </div>

              {/* Message */}
              <Textarea
                label="Message"
                id="message"
                placeholder="Tell us about your project and goals..."
                required
                rows={5}
                error={errors.message?.message}
                {...register('message')}
              />

              {/* AI Callback Checkbox */}
              <div className="frosted-glass p-4 rounded-xl border border-slate-200">
                <label className="flex items-start space-x-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    {...register('callbackRequested')}
                    className="mt-1 w-5 h-5 rounded border-2 border-indigo-200 bg-transparent checked:bg-gradient-to-r checked:from-indigo-500 checked:to-violet-500 focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                  <div className="flex-1">
                    <span className="text-gray-900 font-medium group-hover:text-indigo-600 transition-colors">
                      Request AI Voice Assistant Callback
                    </span>
                    <p className="text-sm text-gray-600 mt-1">
                      Get a personalized call from our AI assistant within 24 hours to discuss your
                      needs.
                    </p>
                  </div>
                </label>

                {/* Conditional: Best Time to Call */}
                {callbackRequested && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-slate-200"
                  >
                    <label
                      htmlFor="bestTimeToCall"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Best Time to Call <span className="ml-1 text-indigo-600">*</span>
                    </label>
                    <select
                      id="bestTimeToCall"
                      {...register('bestTimeToCall')}
                      className="w-full rounded-lg border border-slate-300 bg-white text-gray-900 px-4 py-3 text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="">Select preferred time</option>
                      <option value="morning">Morning (9AM - 12PM)</option>
                      <option value="afternoon">Afternoon (12PM - 5PM)</option>
                      <option value="evening">Evening (5PM - 8PM)</option>
                      <option value="anytime">Anytime</option>
                    </select>
                    {errors.bestTimeToCall && (
                      <p className="mt-1 text-sm text-red-400">{errors.bestTimeToCall.message}</p>
                    )}
                    {errors.callbackRequested && (
                      <p className="mt-1 text-sm text-red-400">{errors.callbackRequested.message}</p>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full shadow-modern hover:scale-105 transition-all bg-gradient-to-r from-indigo-500 to-violet-500"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : callbackRequested ? (
                  'Request AI Callback'
                ) : (
                  'Send Message'
                )}
              </Button>

              {/* Success/Error Messages */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center space-x-3 rounded-lg frosted-glass border border-green-400/50 bg-green-400/10 px-4 py-3"
                >
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-green-300">{successMessage}</span>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center space-x-3 rounded-lg frosted-glass border border-red-400/50 bg-red-400/10 px-4 py-3"
                >
                  <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  <span className="text-red-300">
                    Failed to send message. Please try again or email us directly.
                  </span>
                </motion.div>
              )}

              {/* Privacy Note */}
              <p className="text-sm text-gray-600 text-center">
                We respect your privacy. Your information will never be shared.
              </p>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
