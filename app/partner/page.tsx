import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FreelancerApplyForm from '@/components/forms/FreelancerApplyForm'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Partner Portal',
  description: 'Join the HawkLab freelancer network.',
}

const BENEFITS = [
  'Consistent stream of verified IT tasks',
  'Flexible hours — take jobs when you want',
  'Weekly payouts',
  'Access to HawkLab knowledge base and tools',
]

export default function PartnerPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] pt-20">
        <div className="wrap py-12 lg:py-16">
          <style>{`
            .partner-layout { display: flex; flex-direction: column; gap: 2rem; align-items: flex-start; }
            .partner-left { width: 100%; position: relative; z-index: 10; background: var(--bg); padding-bottom: 1rem; }
            .partner-right { width: 100%; position: relative; z-index: 0; }
            @media (min-width: 1024px) {
              .partner-layout { flex-direction: row; gap: 3rem; }
              .partner-left { width: 41.666%; position: sticky; top: 7rem; background: transparent; padding-bottom: 0; }
              .partner-right { width: 58.333%; }
            }
          `}</style>
          <div className="partner-layout">
            
            {/* Left panel */}
            <div className="partner-left">
              <span className="badge-blue mb-4 inline-block">Partner With Us</span>
              <h1 className="h-section font-display mt-2 mb-4">
                Join the HawkLab <br/> Freelancer Network
              </h1>
              <p className="t-muted mb-8 text-lg max-w-md">
                We are building the most reliable IT support network in Tamil Nadu. Apply to become a verified HawkLab technician.
              </p>

              <ul className="space-y-4 mb-10">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--fg)] font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[var(--hawk-blue)] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right panel — form */}
            <div className="partner-right card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold mb-6">Apply Now</h2>
              <FreelancerApplyForm />
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
