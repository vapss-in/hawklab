'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { getSupabaseClient } from '@/lib/supabase'
import Logo from '@/components/ui/Logo'

const loginSchema = z.object({
  email:    z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})
type LoginFormData = z.infer<typeof loginSchema>

export default function AdminLoginPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [showPw, setShowPw] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormData) {
    console.log('[Login] form submit fired with data:', { email: data.email })
    setError(null)
    
    console.log('[Login] calling signInWithPassword...')
    const { data: authData, error: err } = await getSupabaseClient().auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })
    
    console.log('[Login] auth response:', { authData, err })
    
    if (err) { 
      console.error('[Login] auth error:', err.message)
      setError(err.message || 'Invalid email or password.')
      return 
    }
    
    console.log('[Login] auth success, pushing to /admin')
    router.push('/admin')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-hero bg-dot-grid">
      <div className="card max-w-sm w-full p-10 text-center">
        <div className="flex justify-center mb-2">
          <Logo variant="color" size={40} />
        </div>

        <h2 className="text-xl font-semibold text-white mt-6" style={{ fontFamily: 'var(--font-syne)' }}>
          Admin Access
        </h2>
        <p className="t-muted text-sm mt-1">Sign in to the HawkLab admin panel</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4 text-left">
          <div>
            <label htmlFor="email" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-2)', fontFamily: 'var(--font-dm-sans)' }}>
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="admin@hawklab.in"
              {...register('email')}
              className="w-full rounded-xl px-4 py-2.5 text-sm outline-none text-white placeholder:text-[var(--text-3)]"
              style={{ background: 'var(--bg-card-2)', border: `1px solid ${errors.email ? '#f87171' : 'var(--border)'}`, fontFamily: 'var(--font-dm-sans)' }}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-2)', fontFamily: 'var(--font-dm-sans)' }}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                {...register('password')}
                className="w-full rounded-xl px-4 py-2.5 pr-10 text-sm outline-none text-white placeholder:text-[var(--text-3)]"
                style={{ background: 'var(--bg-card-2)', border: `1px solid ${errors.password ? '#f87171' : 'var(--border)'}`, fontFamily: 'var(--font-dm-sans)' }}
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-3)' }}>
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {error && (
            <p className="text-red-400 text-xs text-center py-2 rounded-lg" style={{ background: 'rgba(248,113,113,0.08)' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3 disabled:opacity-60 mt-2"
          >
            {isSubmitting
              ? <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              : <LogIn size={16} />}
            {isSubmitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
