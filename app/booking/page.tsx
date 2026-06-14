import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import BookingForm from '@/components/forms/BookingForm'
import Logo from '@/components/ui/Logo'
import { CheckCircle2, Phone, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Book a Service',
  description: 'Book IT support, laptop repair, CCTV installation, or any service from HawkLab. Get a response within 2 hours.',
}

const WHY_US = [
  'Response within 2 hours',
  'Certified technicians, 5+ years experience',
  'Transparent pricing, no hidden charges',
  '90-day warranty on all hardware repairs',
  'Onsite, pickup & remote options available',
]

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] pt-20">
        <div className="wrap py-12 lg:py-16">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">

            {/* Left panel */}
            <div className="lg:sticky lg:top-28">
              <Logo variant="color" size={36} />
              <h1 className="h-section font-display mt-6 mb-3">
                Book a Service
              </h1>
              <p className="t-muted mb-8">
                Fill in the quick form and our team will confirm your slot within 2 hours —
                no spam, no nonsense.
              </p>

              <ul className="space-y-3 mb-10">
                {WHY_US.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--fg-muted)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--hawk-blue)] mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="card p-5 space-y-3">
                <p className="text-xs t-label mb-1">Prefer to call?</p>
                <a
                  href="tel:+919500618899"
                  className="flex items-center gap-2 text-sm text-[var(--fg)] hover:text-[var(--hawk-amber)] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +91 95006 18899
                </a>
                <a
                  href="https://wa.me/919500618899"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-green-400 hover:text-green-300 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp us
                </a>
              </div>
            </div>

            {/* Right panel — form */}
            <div>
              <BookingForm />
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
