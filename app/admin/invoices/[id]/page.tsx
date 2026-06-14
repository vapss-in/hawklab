import { createSupabaseServerClient } from '@/lib/supabase-server'
import { FileDigit } from 'lucide-react'
import InvoiceDetail from './InvoiceDetail'
import Link from 'next/link'

export default async function InvoicePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const supabase = await createSupabaseServerClient()
  const { data: invoice } = await supabase.from('invoices').select('*').eq('id', params.id).single()

  if (!invoice) return <div className="p-6">Invoice not found</div>

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/invoices" className="text-xs text-[var(--text-3)] hover:text-white transition-colors">
          ← Back
        </Link>
        <FileDigit size={20} style={{ color: 'var(--hawk-blue)' }} className="ml-2" />
        <h1 className="text-lg font-semibold text-white" style={{ fontFamily: 'var(--font-syne)' }}>
          Edit Invoice
        </h1>
      </div>
      <InvoiceDetail invoice={invoice} />
    </div>
  )
}
