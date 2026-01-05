import { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  name: string
  description: string
  icon: LucideIcon
  benefits: string[]
}

export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}

export interface ContactFormData {
  name: string
  email: string
  phone?: string
  serviceInterest: 'voice-agents' | 'automation' | 'integration' | 'consultation'
  message: string
}
