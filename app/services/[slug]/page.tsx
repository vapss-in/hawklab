// ✅ FIXED: /services/[slug] page — was missing, caused 404 for all service detail links
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CTABanner from '@/components/sections/CTABanner'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { ChevronLeft } from 'lucide-react'
import { createSupabaseServerClient } from '@/lib/supabase-server'

// Dynamic rendering since we rely on cookies for the Supabase client
export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createSupabaseServerClient()
  const { data: service } = await supabase.from('services').select('*').eq('slug', slug).single()
  
  if (!service) return { title: 'Service Not Found' }
  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createSupabaseServerClient()
  const { data: service } = await supabase.from('services').select('*').eq('slug', slug).single()

  if (!service) notFound()

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm t-muted hover:text-[var(--hawk-blue)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> All Services
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-[var(--hawk-faint)] flex items-center justify-center shrink-0">
                <ServiceIcon slug={slug} iconSize={26} />
              </div>
              <h1 className="h-section font-display text-[var(--fg)]">{service.title}</h1>
            </div>
            <p className="t-muted text-lg max-w-2xl">{service.description}</p>
          </div>
        </section>

        {/* Content */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-10">
              <div>
                <h2 className="font-display text-xl font-semibold text-[var(--fg)] mb-4">Overview</h2>
                <p className="t-muted leading-relaxed whitespace-pre-wrap">
                  {service.long_description || 'No detailed overview available for this service yet.'}
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="font-display font-semibold text-[var(--fg)] mb-4">Service Details</h3>
                {service.price_range && (
                  <div className="mb-6">
                    <p className="text-sm t-muted mb-1">Indicative Pricing</p>
                    <p className="font-mono text-lg text-[var(--hawk-blue)]">{service.price_range}</p>
                  </div>
                )}
                <Link href="/booking" className="btn-amber w-full flex items-center justify-center py-2.5">
                  Book This Service
                </Link>
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
