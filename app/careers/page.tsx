import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers',
  description: "Join the HawkLab team. We're hiring engineers, technicians, and sales pros.",
}

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)] pt-20">
        <div className="wrap py-12 lg:py-16">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="badge-amber mb-4 inline-block">Join the team</span>
            <h1 className="h-section font-display mb-4">
              Build the future of IT with <span className="text-grad-blue">HawkLab</span>
            </h1>
            <p className="t-muted text-lg">
              We're a fast-growing tech company in Coimbatore looking for passionate problem solvers.
            </p>
          </div>

          <div className="card p-10 text-center max-w-2xl mx-auto">
            <h2 className="font-display text-xl mb-3 text-[var(--fg)]">No open positions right now</h2>
            <p className="t-muted mb-6">
              While we aren't actively hiring for any specific roles at the moment, we're always on the lookout for talented individuals. If you think you'd be a great fit for HawkLab, we'd love to hear from you.
            </p>
            <a href="mailto:careers@hawklab.in" className="btn-blue inline-flex items-center gap-2 px-6 py-2">
              Email your CV
            </a>
          </div>

          <div className="mt-16 text-center">
            <p className="t-muted mb-4">Are you an independent IT professional or contractor?</p>
            <Link href="/partner" className="text-[var(--hawk-blue)] hover:text-[var(--hawk-amber)] inline-flex items-center gap-1 font-medium transition-colors">
              Join our Freelancer Network <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
