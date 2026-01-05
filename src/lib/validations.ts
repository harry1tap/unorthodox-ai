import { z } from 'zod'

export const contactSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    phone: z.string().optional(),
    serviceInterest: z.enum(['voice-agents', 'automation', 'integration', 'consultation']),
    message: z.string().min(10, 'Message must be at least 10 characters'),
    callbackRequested: z.boolean(),
    bestTimeToCall: z.string().optional(),
  })
  .refine(
    (data) => {
      // If callback is requested, phone and bestTimeToCall are required
      if (data.callbackRequested) {
        return !!data.phone && data.phone.length > 0 && !!data.bestTimeToCall
      }
      return true
    },
    {
      message: 'Phone number and preferred time are required for callback requests',
      path: ['callbackRequested'],
    }
  )

export type ContactFormData = z.infer<typeof contactSchema>
