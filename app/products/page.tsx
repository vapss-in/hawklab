import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProductCatalog from './ProductCatalog'
import CTABanner from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  title: 'Products & Hardware',
  description:
    'Browse laptops, desktops, servers, networking hardware and IT accessories available through HawkLab in Coimbatore. Request a quote today.',
}

export default async function ProductsPage() {
  const supabase = await createSupabaseServerClient()
  
  // Fetch products from DB
  const { data: dbProducts, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
  
  const products = dbProducts || []

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg)]">
        {/* Header */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 text-center">
            <span className="badge-amber mb-4 inline-block">Enterprise Hardware</span>
            <h1 className="h-section font-display mb-4">
              Products Catalogue
            </h1>
            <p className="t-muted max-w-xl mx-auto">
              Genuine IT hardware sourced from authorised distributors. Browse our catalogue and request a custom quote for your business.
            </p>
          </div>
        </section>

        {/* Client Catalog */}
        <ProductCatalog initialProducts={products} />

        <CTABanner />
      </main>
      <Footer />
    </>
  )
}
