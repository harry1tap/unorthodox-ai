import { Resend } from 'resend'

interface EmailParams {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailParams) {
  // Initialize Resend lazily to avoid build-time errors
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn('RESEND_API_KEY not set, skipping email send')
    return null
  }

  const resend = new Resend(apiKey)

  try {
    const { data, error } = await resend.emails.send({
      from: 'Unorthodox AI <onboarding@resend.dev>', // Update this when you have a verified domain
      to,
      subject,
      html,
    })

    if (error) {
      throw error
    }

    return data
  } catch (error) {
    console.error('Email sending error:', error)
    throw error
  }
}
