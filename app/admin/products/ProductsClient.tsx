'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getSupabaseClient } from '@/lib/supabase'

export default function ProductsClient({ initialData }: { initialData: any[] }) {
  const [products, setProducts] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentProduct, setCurrentProduct] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentProduct({
      name: '', brand: '', category: '', price: 0, specs: '{}', in_stock: true
    })
    setIsEditing(true)
  }

  const handleEdit = (product: any) => {
    setCurrentProduct({
      ...product,
      specs: typeof product.specs === 'object' ? JSON.stringify(product.specs, null, 2) : String(product.specs || '{}')
    })
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    setProducts(products.filter(p => p.id !== id))
    router.refresh()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    let specsObj = {}
    try {
      specsObj = JSON.parse(currentProduct.specs)
    } catch (e) {
      alert('Specs must be valid JSON')
      setLoading(false)
      return
    }

    const payload = {
      name: currentProduct.name,
      brand: currentProduct.brand,
      category: currentProduct.category,
      price: Number(currentProduct.price),
      in_stock: currentProduct.in_stock,
      specs: specsObj,
    }

    if (currentProduct.id) {
      const { data, error } = await supabase.from('products').update(payload).eq('id', currentProduct.id).select().single()
      if (!error && data) setProducts(products.map(p => p.id === data.id ? data : p))
    } else {
      const { data, error } = await supabase.from('products').insert(payload).select().single()
      if (!error && data) setProducts([data, ...products])
    }
    
    setLoading(false)
    setIsEditing(false)
    router.refresh()
  }

  if (isEditing) {
    return (
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-display">{currentProduct.id ? 'Edit Product' : 'New Product'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Name</Label>
              <Input value={currentProduct.name} onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Brand</Label>
              <Input value={currentProduct.brand} onChange={e => setCurrentProduct({...currentProduct, brand: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Category</Label>
              <Input value={currentProduct.category} onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Price (₹)</Label>
              <Input type="number" value={currentProduct.price} onChange={e => setCurrentProduct({...currentProduct, price: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Specs (JSON format)</Label>
            <textarea 
              className="w-full bg-[var(--bg-input)] border border-[var(--border)] rounded-md p-3 text-sm text-[var(--text)] font-mono min-h-[100px]"
              value={currentProduct.specs} 
              onChange={e => setCurrentProduct({...currentProduct, specs: e.target.value})} 
            />
          </div>
          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="in_stock" checked={currentProduct.in_stock} onChange={e => setCurrentProduct({...currentProduct, in_stock: e.target.checked})} />
            <Label htmlFor="in_stock">In Stock</Label>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Product'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-end mb-6">
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> Add Product</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Name', 'Brand', 'Category', 'Price (₹)', 'Stock', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">{p.name}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{p.brand ?? '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{p.category ?? '—'}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">
                    {p.price != null ? `₹${p.price.toLocaleString('en-IN')}` : '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${p.in_stock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                      {p.in_stock ? 'In stock' : 'Out of stock'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(p)} className="p-1.5 text-[var(--text-2)] hover:text-[var(--hawk-blue)] transition-colors"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 text-[var(--text-2)] hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
