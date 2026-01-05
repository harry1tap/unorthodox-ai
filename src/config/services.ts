import { Bot, Zap, Plug, Sparkles } from 'lucide-react'
import type { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'voice-agents',
    name: 'AI Agents (Voice & Text)',
    description:
      'Custom-built AI agents that handle customer interactions through voice calls, chat, SMS, and email with natural, human-like conversations.',
    icon: Bot,
    benefits: [
      '24/7 availability across all channels',
      'Natural language understanding',
      'Personalized customer interactions',
      'Seamless escalation to human agents',
    ],
  },
  {
    id: 'automation',
    name: 'AI Automation (Voice & Text)',
    description:
      'Automate repetitive communication tasks and workflows across voice, text, and digital channels with intelligent AI systems.',
    icon: Zap,
    benefits: [
      'Reduce operational costs by up to 70%',
      'Handle unlimited concurrent interactions',
      'Instant response times across all channels',
      'Consistent service quality',
    ],
  },
  {
    id: 'integration',
    name: 'System Integration',
    description:
      'Integrate voice and text AI seamlessly with your existing CRM, helpdesk, communication platforms, and business tools.',
    icon: Plug,
    benefits: [
      'Works with your current tech stack',
      'Real-time data synchronization',
      'Custom API integrations',
      'Scalable omnichannel architecture',
    ],
  },
  {
    id: 'consultation',
    name: 'AI Strategy & Consulting',
    description:
      'Expert guidance on implementing voice and text AI solutions tailored to your business needs and customer journey.',
    icon: Sparkles,
    benefits: [
      'Comprehensive omnichannel needs assessment',
      'ROI-focused implementation roadmap',
      'Best practices and training',
      'Ongoing optimization support',
    ],
  },
]
