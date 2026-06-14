'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, X, ArrowUpRight } from 'lucide-react'
import { SafeImage } from '@/components/ui/SafeImage'
import ContactForm from '@/components/forms/ContactForm'
import type { Database } from '@/types/database'

type Product = Database['public']['Tables']['products']['Row']

const CATEGORIES = ['All', 'Laptops', 'Desktops', 'Servers', 'Networking', 'Accessories']

interface ProductCatalogProps {
  initialProducts: Product[]
}

export default function ProductCatalog({ initialProducts }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filtered = activeCategory === 'All'
    ? initialProducts
    : initialProducts.filter(p => (p.category ?? 'Other').toLowerCase() === activeCategory.toLowerCase())

  // Formatting price
  const formatPrice = (price: number | null) => {
    if (!price) return 'Contact for price'
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)
  }

  return (
    <div className="wrap py-12">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-[var(--hawk-blue)] text-white shadow-glow-blue'
                : 'bg-[var(--bg-card)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--hawk-blue)]/50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map(product => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={product.id}
                className="card card-hover flex flex-col overflow-hidden group"
              >
                {/* Image */}
                <div className="aspect-[4/3] bg-hero bg-dot-grid relative flex items-center justify-center p-6 border-b border-[var(--border)]">
                  {product.image_url ? (
                    <SafeImage
                      src={product.image_url}
                      alt={product.name}
                      width={400}
                      height={300}
                      className="w-full h-full object-contain drop-shadow-xl"
                    />
                  ) : (
                    <Package className="w-16 h-16 text-[var(--border)]" />
                  )}
                  {product.brand && (
                    <span className="absolute top-3 left-3 badge-blue text-[10px] uppercase font-bold">
                      {product.brand}
                    </span>
                  )}
                  {!product.in_stock && (
                    <span className="absolute top-3 right-3 badge-gray text-[10px] uppercase font-bold text-red-400">
                      Out of stock
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-semibold text-[var(--fg)] mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs t-muted mb-4 uppercase tracking-wider">{product.category}</p>
                  
                  {/* Specs preview (if any) */}
                  {product.specs && typeof product.specs === 'object' && Object.keys(product.specs).length > 0 && (
                    <div className="mb-4 space-y-1">
                      {Object.entries(product.specs).slice(0, 3).map(([key, val]) => (
                        <p key={key} className="text-xs text-[var(--text-3)] flex justify-between gap-2">
                          <span className="capitalize">{key}:</span>
                          <span className="text-[var(--text-2)] font-medium text-right max-w-[60%] truncate">{String(val)}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--border)]">
                    <span className="font-mono text-[var(--hawk-blue)] font-bold">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs font-medium bg-[var(--bg-card-2)] hover:bg-[var(--hawk-blue)] hover:text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                    >
                      Get Quote <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-24">
          <div className="w-16 h-16 bg-[var(--bg-card)] border border-[var(--border)] rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 t-muted" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[var(--fg)] mb-2">No products found</h3>
          <p className="t-muted">We couldn't find any products in the "{activeCategory}" category.</p>
        </div>
      )}

      {/* Quote Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[99]"
            />
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[100] px-4"
            >
              <div className="card p-6 md:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl border-[var(--hawk-blue)]/20 border-2">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[var(--fg)] mb-1">Request Quote</h2>
                    <p className="text-sm t-muted">For {selectedProduct.name}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="p-2 hover:bg-[var(--bg-card-2)] rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-[var(--fg-muted)]" />
                  </button>
                </div>
                
                <ContactForm
                  defaultValues={{
                    service_interest: 'Product Quote',
                    message: `Hi HawkLab, I would like to request a quote for:\n\nProduct: ${selectedProduct.name}\nBrand: ${selectedProduct.brand ?? 'N/A'}\n\nPlease let me know the best price and availability.`,
                  }}
                  onSuccess={() => setSelectedProduct(null)}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
