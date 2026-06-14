// ✅ FIXED: /blog/[slug] page — was missing, caused 404 for all blog post links
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { ChevronLeft, Clock } from 'lucide-react'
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
  const { data: post } = await supabase.from('blogs').select('*').eq('slug', slug).single()
  
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createSupabaseServerClient()
  const { data: post } = await supabase.from('blogs').select('*').eq('slug', slug).single()

  if (!post) notFound()

  // Simple markdown-ish renderer (H2, paragraphs, bold, lists, HR)
  const renderContent = (md: string) => {
    return md.split('\n\n').map((block, i) => {
      if (block.startsWith('## ')) {
        return (
          <h2 key={i} className="font-display text-xl font-semibold text-[var(--fg)] mt-8 mb-3">
            {block.slice(3)}
          </h2>
        )
      }
      if (block.startsWith('---')) {
        return <hr key={i} className="border-[var(--border)] my-8" />
      }
      if (block.startsWith('- ') || block.includes('\n- ')) {
        const items = block.split('\n').filter((l) => l.startsWith('- '))
        return (
          <ul key={i} className="list-disc list-inside space-y-1 my-4">
            {items.map((item, j) => (
              <li
                key={j}
                className="t-muted text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: item
                    .slice(2)
                    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[var(--fg)]">$1</strong>')
                    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-[var(--hawk-blue)] underline hover:text-[var(--hawk-amber)] transition-colors">$1</a>'),
                }}
              />
            ))}
          </ul>
        )
      }
      return (
        <p
          key={i}
          className="t-muted text-base leading-relaxed my-4"
          dangerouslySetInnerHTML={{
            __html: block
              .replace(/\*\*(.+?)\*\*/g, '<strong class="text-[var(--fg)]">$1</strong>')
              .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-[var(--hawk-blue)] underline hover:text-[var(--hawk-amber)] transition-colors">$1</a>')
              .replace(/\*(.+?)\*/g, '<em>$1</em>'),
          }}
        />
      )
    })
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="page-hero-pad bg-hero bg-dot-grid relative overflow-hidden">
          <div className="wrap relative z-10 max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm t-muted hover:text-[var(--hawk-blue)] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Blog
            </Link>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {(post.tags || []).map((tag: string) => (
                <span key={tag} className="badge-blue text-[10px]">{tag}</span>
              ))}
            </div>

            <h1 className="h-section font-display text-[var(--fg)] mb-4">{post.title}</h1>

            <p className="text-sm t-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(post.published_at || new Date().toISOString())} · {post.reading_time || 5} min read
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="section-pad bg-[var(--bg)]">
          <div className="wrap max-w-3xl mx-auto">
            <div className="card p-8 md:p-10">
              {renderContent(post.content || '')}
            </div>

            {/* Back link */}
            <div className="mt-8 text-center">
              <Link href="/blog" className="btn-ghost px-6 py-2 inline-flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" /> Back to Blog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
