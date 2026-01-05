import { Twitter, Linkedin, Mail } from 'lucide-react'
import type { NavLink, SocialLink } from '@/types'

export const siteConfig = {
  name: 'Unorthodox AI',
  description:
    'Transform your business with voice-first AI agents and automation. Custom voice and text-based AI for customer support, sales, and intelligent business operations.',
  url: 'https://unorthodoxai.com',
  ogImage: 'https://unorthodoxai.com/og-image.jpg',
  keywords: [
    'Voice AI',
    'AI Voice Agents',
    'Voice Automation',
    'AI Customer Support',
    'Voice Technology',
    'Conversational AI',
    'Voice Assistant',
    'AI Integration',
    'Text AI Agents',
    'AI Sales Agents',
    'Omnichannel AI',
    'Business Automation',
  ],
  author: {
    name: 'Unorthodox AI',
    email: 'contact@unorthodoxai.com',
  },
}

export const navLinks: NavLink[] = [
  {
    label: 'Services',
    href: '#services',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
]

export const socialLinks: SocialLink[] = [
  {
    label: 'Twitter',
    href: 'https://twitter.com/unorthodoxai',
    icon: Twitter,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/unorthodox-ai',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:contact@unorthodoxai.com',
    icon: Mail,
  },
]
