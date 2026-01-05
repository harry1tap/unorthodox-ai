import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validations'
import { sendEmail } from '@/lib/email'

const WEBHOOK_URL = process.env.WEBHOOK_URL || 'http://n8n.unorthodoxai.io:5678/webhook/websiteEnquiry'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate request data
    const validatedData = contactSchema.parse(body)

    // Format service interest for display
    const serviceLabels: Record<string, string> = {
      'voice-agents': 'AI Voice Agents',
      'automation': 'Voice Automation',
      'integration': 'System Integration',
      'consultation': 'AI Strategy & Consulting',
    }

    const serviceLabel = serviceLabels[validatedData.serviceInterest] || validatedData.serviceInterest

    // If callback is requested, send to webhook for AI agent processing
    if (validatedData.callbackRequested) {
      try {
        const webhookPayload = {
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone || '',
          serviceInterest: serviceLabel,
          message: validatedData.message,
          callbackRequested: true,
          bestTimeToCall: validatedData.bestTimeToCall || '',
          timestamp: new Date().toISOString(),
          source: 'unorthodoxai.com',
        }

        const webhookResponse = await fetch(WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(webhookPayload),
        })

        if (!webhookResponse.ok) {
          console.error('Webhook failed:', await webhookResponse.text())
          // Continue to send email as fallback
        }
      } catch (webhookError) {
        console.error('Webhook error:', webhookError)
        // Continue to send email as fallback
      }
    }

    // Send email notification (always as backup)
    await sendEmail({
      to: 'contact@unorthodoxai.com', // Update this to your actual email
      subject: `New Contact Form Submission${validatedData.callbackRequested ? ' - CALLBACK REQUESTED' : ''} - ${serviceLabel}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #6B46C1 0%, #3B82F6 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
              .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
              .field { margin-bottom: 20px; }
              .label { font-weight: bold; color: #6B46C1; display: block; margin-bottom: 5px; }
              .value { background: white; padding: 10px; border-radius: 4px; border-left: 3px solid #6B46C1; }
              .callback-badge { background: #10B981; color: white; padding: 8px 12px; border-radius: 4px; display: inline-block; margin-bottom: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2 style="margin: 0;">New Contact Form Submission</h2>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">From Unorthodox AI Website</p>
              </div>
              <div class="content">
                ${validatedData.callbackRequested ? '<div class="callback-badge">🎯 AI CALLBACK REQUESTED</div>' : ''}

                <div class="field">
                  <span class="label">Name:</span>
                  <div class="value">${validatedData.name}</div>
                </div>

                <div class="field">
                  <span class="label">Email:</span>
                  <div class="value">${validatedData.email}</div>
                </div>

                ${validatedData.phone ? `
                <div class="field">
                  <span class="label">Phone:</span>
                  <div class="value">${validatedData.phone}</div>
                </div>
                ` : ''}

                ${validatedData.callbackRequested && validatedData.bestTimeToCall ? `
                <div class="field">
                  <span class="label">Best Time to Call:</span>
                  <div class="value">${validatedData.bestTimeToCall}</div>
                </div>
                ` : ''}

                <div class="field">
                  <span class="label">Service Interest:</span>
                  <div class="value">${serviceLabel}</div>
                </div>

                <div class="field">
                  <span class="label">Message:</span>
                  <div class="value">${validatedData.message}</div>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    const successMessage = validatedData.callbackRequested
      ? 'Thank you! Our AI assistant will call you within 24 hours.'
      : 'Message sent successfully'

    return NextResponse.json({ success: true, message: successMessage }, { status: 200 })
  } catch (error) {
    console.error('Contact form error:', error)

    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
