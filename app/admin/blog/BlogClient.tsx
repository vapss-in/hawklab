'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Edit2, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getSupabaseClient } from '@/lib/supabase'

export default function BlogClient({ initialData }: { initialData: any[] }) {
  const [blogs, setBlogs] = useState(initialData)
  const [isEditing, setIsEditing] = useState(false)
  const [currentBlog, setCurrentBlog] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = getSupabaseClient()
  const router = useRouter()

  const handleCreate = () => {
    setCurrentBlog({
      title: '', slug: '', excerpt: '', content: '', is_published: false, reading_time: 5, tags: ''
    })
    setIsEditing(true)
  }

  const handleEdit = (blog: any) => {
    setCurrentBlog({
      ...blog,
      tags: blog.tags ? blog.tags.join(', ') : ''
    })
    setIsEditing(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return
    await supabase.from('blogs').delete().eq('id', id)
    setBlogs(blogs.filter(b => b.id !== id))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const payload = {
      title: currentBlog.title,
      slug: currentBlog.slug,
      excerpt: currentBlog.excerpt,
      content: currentBlog.content,
      is_published: currentBlog.is_published,
      reading_time: Number(currentBlog.reading_time),
      tags: currentBlog.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
    }

    if (currentBlog.id) {
      const { data, error } = await supabase.from('blogs').update(payload).eq('id', currentBlog.id).select().single()
      if (!error && data) {
        setBlogs(blogs.map(b => b.id === data.id ? data : b))
      }
    } else {
      const { data, error } = await supabase.from('blogs').insert(payload).select().single()
      if (!error && data) {
        setBlogs([data, ...blogs])
      }
    }
    
    setLoading(false)
    setIsEditing(false)
    router.refresh()
  }

  if (isEditing) {
    return (
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-display">{currentBlog.id ? 'Edit Post' : 'New Post'}</h2>
          <Button variant="ghost" onClick={() => setIsEditing(false)}><X className="w-4 h-4" /></Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Title</Label>
              <Input value={currentBlog.title} onChange={e => setCurrentBlog({...currentBlog, title: e.target.value})} required />
            </div>
            <div className="space-y-1">
              <Label>Slug</Label>
              <Input value={currentBlog.slug} onChange={e => setCurrentBlog({...currentBlog, slug: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-1">
            <Label>Excerpt</Label>
            <Textarea value={currentBlog.excerpt} onChange={e => setCurrentBlog({...currentBlog, excerpt: e.target.value})} rows={2} required />
          </div>
          <div className="space-y-1">
            <Label>Content (Markdown)</Label>
            <Textarea value={currentBlog.content} onChange={e => setCurrentBlog({...currentBlog, content: e.target.value})} rows={10} required />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Tags (comma separated)</Label>
              <Input value={currentBlog.tags} onChange={e => setCurrentBlog({...currentBlog, tags: e.target.value})} />
            </div>
            <div className="space-y-1">
              <Label>Reading Time (mins)</Label>
              <Input type="number" value={currentBlog.reading_time} onChange={e => setCurrentBlog({...currentBlog, reading_time: e.target.value})} />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="is_published" checked={currentBlog.is_published} onChange={e => setCurrentBlog({...currentBlog, is_published: e.target.checked})} />
            <Label htmlFor="is_published">Published</Label>
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Post'}</Button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-[var(--text-2)]">{blogs.length} posts</p>
        <Button onClick={handleCreate} className="gap-2"><Plus className="w-4 h-4" /> New Post</Button>
      </div>
      
      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border)] shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)]">
              {['Title', 'Slug', 'Status', 'Actions'].map((col) => (
                <th key={col} className="text-left px-5 py-3.5 text-xs font-medium uppercase tracking-wide text-[var(--text-2)]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {blogs.length > 0 ? (
              blogs.map((p) => (
                <tr key={p.id} className="border-b border-[var(--border)]/30 hover:bg-[color-mix(in_srgb,var(--bg)_97%,var(--text))] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[var(--text)]">{p.title}</td>
                  <td className="px-5 py-3.5 text-[var(--text-2)]">{p.slug}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${p.is_published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {p.is_published ? 'Published' : 'Draft'}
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
                <td colSpan={4} className="px-5 py-12 text-center text-[var(--text-2)] text-sm">No posts yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}
