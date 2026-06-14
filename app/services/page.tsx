import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CTABanner from '@/components/sections/CTABanner'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceIcon from '@/components/ui/ServiceIcon'
import GradientThumb from '@/components/ui/GradientThumb'
import { ArrowUpRight } from 'lucide-react'
import { createSupabaseServerClient } from '@/lib/supabase-server'

export const metadata: Metadata = {
  title: 'Services',
  description:
    "Explore HawkLab's IT services — website development, CRM and e-commerce systems, software, cloud, automation and managed IT support in Coimbatore.",
}

const GRADIENTS = [
  'thumb-blue',
  'thumb-teal',
  'thumb-purple',
  'thumb-amber',
  'thumb-red',
]

export default async function ServicesPage() {
  const supabase = await createSupabaseServerClient()
  const { data: dbServices } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const services = dbServices || []

  return (
    <>
      <Navbar />
      <main>
        {/* Mini hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-amber mb-4 inline-block">What we do</span>
            <h1 className="h-section font-display mb-4">
              All Your IT Needs,{' '}
              <span className="text-grad-blue">Under One Roof</span>
            </h1>
            <p className="t-muted max-w-2xl mx-auto">
              From a cracked laptop screen to a full enterprise cloud migration — HawkLab handles it all.
            </p>
          </div>
        </section>

        {/* Services grid */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap">
            <SectionHeader label="All services" title="Browse our services" align="center" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
              {services.map((s, idx) => {
                const gradient = GRADIENTS[idx % GRADIENTS.length]
                return (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="group flex flex-col card card-hover overflow-hidden">
                    <GradientThumb gradientClass={gradient} className="h-36">
                      <ServiceIcon slug={s.slug} iconSize={32} />
                    </GradientThumb>
                    <div className="p-5 flex flex-col flex-1">
                      <h2 className="h-card font-display mb-2 group-hover:text-[var(--hawk-blue)] transition-colors">
                        {s.title}
                      </h2>
                      <p className="text-sm t-muted leading-relaxed mb-4 flex-1">{s.description}</p>
                      {s.price_range && (
                        <div className="mb-4 text-xs font-mono px-2 py-1 bg-[var(--bg-card-2)] inline-block rounded w-fit">
                          {s.price_range}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-xs font-medium text-[var(--hawk-blue)] group-hover:gap-2 transition-all">
                        Learn more <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                )
              })}
              {services.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="t-muted">No services found.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
