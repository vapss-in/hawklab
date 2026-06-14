import type { Metadata } from 'next'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import BlogClient from './BlogClient'

export const metadata: Metadata = { title: 'Blog Posts — Admin' }

export default async function AdminBlogPage() {
  const supabase = await createSupabaseServerClient()

  const { data: blogs, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[var(--text)]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          Blog Posts
        </h1>
        <p className="text-sm text-[var(--text-2)] mt-0.5">
          Manage your website content
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
          <p className="text-red-600 dark:text-red-400 text-sm">{error.message}</p>
        </div>
      )}

      <BlogClient initialData={blogs || []} />
    </div>
  )
}
