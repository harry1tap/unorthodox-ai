import { LucideIcon, ShoppingCart, Heart, Rocket, MessageSquare } from 'lucide-react'

export interface CaseStudyMetric {
  value: string
  label: string
  description: string
}

export interface CaseStudy {
  id: string
  company: string
  industry: string
  icon: LucideIcon
  challenge: string
  solution: string
  results: string
  metrics: CaseStudyMetric[]
  testimonial: {
    quote: string
    author: string
    role: string
  }
  tags: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'ecommerce-support',
    company: 'GlobalShop',
    industry: 'E-Commerce',
    icon: ShoppingCart,
    challenge:
      'High call volumes during peak shopping seasons overwhelmed their support team, leading to long wait times and decreased customer satisfaction.',
    solution:
      'Implemented an AI-powered voice assistant capable of handling product inquiries, order tracking, returns processing, and general customer support 24/7.',
    results:
      'Transformed customer support operations with instant response times, reduced operational costs, and significantly improved customer satisfaction scores.',
    metrics: [
      {
        value: '87%',
        label: 'Call Time Reduction',
        description: 'Average call handling time decreased',
      },
      {
        value: '$2.4M',
        label: 'Annual Savings',
        description: 'Cost reduction from automation',
      },
      {
        value: '95%',
        label: 'Satisfaction Increase',
        description: 'Customer satisfaction score improvement',
      },
    ],
    testimonial: {
      quote:
        'Unorthodox AI transformed our customer support. We went from overwhelmed to effortlessly scaling during Black Friday.',
      author: 'Sarah Chen',
      role: 'VP of Customer Experience',
    },
    tags: ['24/7 Support', 'Cost Reduction', 'Scalability'],
  },
  {
    id: 'healthcare-scheduling',
    company: 'MediCare Plus',
    industry: 'Healthcare',
    icon: Heart,
    challenge:
      'Manual appointment scheduling consumed staff time and resulted in high no-show rates. Patients experienced long hold times and scheduling errors.',
    solution:
      'Deployed an AI voice agent to handle appointment scheduling, reminders, rescheduling, and patient intake questionnaires with natural conversational ability.',
    results:
      'Streamlined appointment management with automated scheduling, intelligent reminders, and improved patient engagement leading to operational excellence.',
    metrics: [
      {
        value: '10,000+',
        label: 'Monthly Appointments',
        description: 'Automated appointments per month',
      },
      {
        value: '60%',
        label: 'No-Show Reduction',
        description: 'Decrease in missed appointments',
      },
      {
        value: '4.8/5',
        label: 'Patient Satisfaction',
        description: 'Average patient rating',
      },
    ],
    testimonial: {
      quote:
        'Our staff can now focus on patient care instead of phone calls. The AI handles scheduling flawlessly.',
      author: 'Dr. Michael Rodriguez',
      role: 'Chief Medical Officer',
    },
    tags: ['Healthcare', 'Automation', 'Patient Experience'],
  },
  {
    id: 'saas-onboarding',
    company: 'CloudTech Solutions',
    industry: 'SaaS',
    icon: Rocket,
    challenge:
      'Complex onboarding process led to user confusion, lengthy setup times, and low trial-to-paid conversion rates.',
    solution:
      'Created an intelligent voice-guided onboarding system that walks users through setup, answers questions in real-time, and provides personalized assistance.',
    results:
      'Revolutionized user onboarding with interactive voice guidance, resulting in faster activation, higher accuracy, and dramatically improved conversion rates.',
    metrics: [
      {
        value: '3x',
        label: 'Faster Onboarding',
        description: 'Average completion time reduced',
      },
      {
        value: '92%',
        label: 'Data Accuracy',
        description: 'Information capture accuracy',
      },
      {
        value: '40%',
        label: 'Conversion Increase',
        description: 'Trial-to-paid conversion lift',
      },
    ],
    testimonial: {
      quote:
        'The voice-guided onboarding is a game-changer. Users love it and our conversion rate proves it.',
      author: 'Emma Thompson',
      role: 'Head of Product',
    },
    tags: ['SaaS', 'Onboarding', 'Conversion'],
  },
  {
    id: 'b2b-sales-automation',
    company: 'Apex Commercial',
    industry: 'B2B Sales',
    icon: MessageSquare,
    challenge:
      'Sales team struggled to follow up with inbound leads quickly, resulting in low conversion rates. Manual outreach via email and SMS was time-consuming and inconsistent.',
    solution:
      'Deployed AI-powered text-based sales agents to instantly engage leads via SMS and email, qualify prospects, schedule demos, and nurture relationships with personalized follow-ups.',
    results:
      'Revolutionized sales operations with instant lead engagement, automated qualification, and intelligent nurturing—dramatically increasing pipeline velocity and sales team productivity.',
    metrics: [
      {
        value: '5x',
        label: 'Faster Lead Response',
        description: 'Response time to new leads',
      },
      {
        value: '68%',
        label: 'Conversion Increase',
        description: 'Lead-to-opportunity conversion',
      },
      {
        value: '12hrs',
        label: 'Time Saved Daily',
        description: 'Per sales representative',
      },
    ],
    testimonial: {
      quote:
        'The AI sales agents handle lead qualification flawlessly. Our team now focuses on closing deals instead of chasing cold leads.',
      author: 'Marcus Johnson',
      role: 'VP of Sales',
    },
    tags: ['Sales Automation', 'Lead Generation', 'Text AI'],
  },
]
