import { Resend } from 'resend'
// ✅ FIXED: Use lib/config.ts instead of raw process.env access
import { WHATSAPP_NUMBER, getResendApiKey, getAdminEmail } from '@/lib/config'

// Lazy initialization to avoid module-level errors during build
let _resend: Resend | null = null

export function getResend(): Resend | null {
  const key = getResendApiKey()
  if (!key) {
    console.warn('[HawkLab Email] RESEND_API_KEY is not set. Emails will be mocked.')
    return null
  }
  if (!_resend) {
    _resend = new Resend(key)
  }
  return _resend
}

interface BookingConfirmationParams {
  to: string
  name: string
  ticket_no: string
  service_type: string
}

export async function sendBookingConfirmation({
  to,
  name,
  ticket_no,
  service_type,
}: BookingConfirmationParams) {
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi HawkLab, my ticket is ${ticket_no}`)}`

  const customerHtml = `
    <!DOCTYPE html>
    <html>
    <body style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #2C2C2A;">
      <div style="background: #042C53; padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
        <h1 style="color: white; font-size: 24px; margin: 0;">🦅 HawkLab</h1>
        <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0;">Sharp Tech. Swift Solutions.</p>
      </div>
      <div style="border: 1px solid #E6F1FB; border-top: none; border-radius: 0 0 12px 12px; padding: 32px;">
        <h2 style="color: #185FA5; font-size: 20px;">Booking Confirmed!</h2>
        <p>Hi <strong>${name}</strong>,</p>
        <p>Your service booking has been received. Here is your ticket:</p>
        <div style="background: #E6F1FB; border-radius: 8px; padding: 20px; text-align: center; margin: 24px 0;">
          <p style="color: #888780; font-size: 12px; margin: 0; text-transform: uppercase; letter-spacing: 0.1em;">Ticket Number</p>
          <p style="color: #042C53; font-size: 32px; font-weight: 700; margin: 8px 0; font-family: monospace;">${ticket_no}</p>
          <p style="color: #888780; font-size: 14px; margin: 0;">Service: ${service_type}</p>
        </div>
        <p style="color: #185FA5; font-weight: 600;">We'll contact you within 2 hours to confirm your appointment.</p>
        <hr style="border: none; border-top: 1px solid #E6F1FB; margin: 24px 0;" />
        <p>Need faster help?</p>
        <a href="${whatsappLink}" style="display: inline-block; background: #25D366; color: white; padding: 12px 24px; border-radius: 999px; text-decoration: none; font-weight: 600;">
          Chat on WhatsApp
        </a>
        <p style="color: #888780; font-size: 12px; margin-top: 32px;">© 2026 HawkLab, Coimbatore. <a href="https://hawklab.in">hawklab.in</a></p>
      </div>
    </body>
    </html>
  `

  const resend = getResend()
  if (!resend) {
    console.log('[Mock Email] Booking Confirmation ->', to)
    console.log('[Mock Email] Booking Alert ->', getAdminEmail())
    return
  }

  await Promise.all([
    resend.emails.send({
      from: 'HawkLab <bookings@hawklab.in>',
      to,
      subject: `Your HawkLab booking is confirmed — ${ticket_no}`,
      html: customerHtml,
    }),
    resend.emails.send({
      from: 'HawkLab Bookings <bookings@hawklab.in>',
      to: getAdminEmail(),
      subject: `New booking — ${ticket_no} | ${service_type}`,
      html: `<p><strong>Ticket:</strong> ${ticket_no}</p><p><strong>Customer:</strong> ${name}</p><p><strong>Email:</strong> ${to}</p><p><strong>Service:</strong> ${service_type}</p>`,
    }),
  ])
}

interface ContactAlertParams {
  name: string
  email: string
  phone?: string
  message: string
  service_interest?: string
}

export async function sendContactAlert({
  name,
  email,
  phone,
  message,
  service_interest,
}: ContactAlertParams) {
  const resend = getResend()
  if (!resend) {
    console.log('[Mock Email] Contact Alert ->', getAdminEmail(), 'from', email)
    return
  }

  await resend.emails.send({
    from: 'HawkLab Contact <contact@hawklab.in>',
    to: getAdminEmail(),
    subject: `New HawkLab enquiry from ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <body style="font-family: system-ui, sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; color: #2C2C2A;">
        <h2 style="color: #185FA5;">New Enquiry from hawklab.in</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #888780; font-size: 13px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${name}</td></tr>
          <tr><td style="padding: 8px 0; color: #888780; font-size: 13px;">Email</td><td style="padding: 8px 0;">${email}</td></tr>
          ${phone ? `<tr><td style="padding: 8px 0; color: #888780; font-size: 13px;">Phone</td><td style="padding: 8px 0;">${phone}</td></tr>` : ''}
          ${service_interest ? `<tr><td style="padding: 8px 0; color: #888780; font-size: 13px;">Service</td><td style="padding: 8px 0;">${service_interest}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #888780; font-size: 13px; vertical-align: top;">Message</td><td style="padding: 8px 0;">${message}</td></tr>
        </table>
      </body>
      </html>
    `,
  })
}
