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

const PLACEHOLDER_PRODUCTS = [
  { id: '1', name: 'Dell Latitude 3420', brand: 'Dell', category: 'Laptops', price: 42500, specs: { 'Processor': 'Core i5 11th Gen', 'RAM': '8GB', 'Storage': '512GB SSD' }, image_url: null, in_stock: true, created_at: new Date().toISOString() },
  { id: '2', name: 'HP ProDesk 400 G7', brand: 'HP', category: 'Desktops', price: 38000, specs: { 'Processor': 'Core i3 10th Gen', 'RAM': '8GB', 'Storage': '1TB HDD' }, image_url: null, in_stock: true, created_at: new Date().toISOString() },
  { id: '3', name: 'Cisco C9200L-48P-4G', brand: 'Cisco', category: 'Networking', price: 125000, specs: { 'Ports': '48 PoE+', 'Uplink': '4x 1G SFP' }, image_url: null, in_stock: false, created_at: new Date().toISOString() },
  { id: '4', name: 'Logitech MX Master 3S', brand: 'Logitech', category: 'Accessories', price: 8995, specs: { 'Type': 'Wireless Mouse', 'Sensor': '8000 DPI' }, image_url: null, in_stock: true, created_at: new Date().toISOString() },
  { id: '5', name: 'Dell PowerEdge T150', brand: 'Dell', category: 'Servers', price: 95000, specs: { 'Processor': 'Xeon E-2314', 'RAM': '16GB', 'Storage': '2TB HDD' }, image_url: null, in_stock: true, created_at: new Date().toISOString() },
  { id: '6', name: 'Ubiquiti UniFi U6 Lite', brand: 'Ubiquiti', category: 'Networking', price: 11500, specs: { 'Type': 'Wi-Fi 6 AP', 'Speed': '1.5 Gbps' }, image_url: null, in_stock: true, created_at: new Date().toISOString() },
]

export default async function ProductsPage() {
  const supabase = await createSupabaseServerClient()
  
  // Fetch products from DB
  const { data: dbProducts, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
  
  // Use DB products if available, else fallback to placeholders
  const products = (dbProducts && dbProducts.length > 0) ? dbProducts : PLACEHOLDER_PRODUCTS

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
