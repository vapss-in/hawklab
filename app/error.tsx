'use client'

import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ reset }: Props) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="card max-w-md w-full p-12 text-center">
        <AlertTriangle size={48} className="mx-auto text-amber-400 mb-6" />
        <h2
          className="text-2xl text-white"
          style={{ fontFamily: 'var(--font-syne)', fontWeight: 700 }}
        >
          Something went wrong
        </h2>
        <p className="t-muted text-sm mt-3 mb-8">
          An unexpected error occurred. Please try again or contact support if the problem persists.
        </p>
        <div className="flex flex-col gap-3">
          <button onClick={reset} className="btn-primary justify-center">
            Try Again
          </button>
          <Link href="/" className="btn-ghost justify-center">
            Go Home
          </Link>
        </div>
        <a
          href="https://wa.me/919500618899?text=Hi+HawkLab%2C+I+encountered+an+error+on+your+website."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block text-sm text-green-400 hover:underline"
        >
          💬 Contact us on WhatsApp
        </a>
      </div>
    </div>
  )
}
