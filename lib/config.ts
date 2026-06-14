// ✅ FIXED: ENV GUARD — typed constants for all env vars.
// Server-only vars are accessed via functions to defer validation
// (prevents build-time failures when env vars aren't present).

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(
      `[HawkLab] Missing required environment variable: "${name}"\n` +
        `Please ensure it is set in your .env.local file.\n\n` +
        `Required variables:\n` +
        `  NEXT_PUBLIC_SUPABASE_URL        — Supabase project URL\n` +
        `  NEXT_PUBLIC_SUPABASE_ANON_KEY   — Supabase anon/public key\n` +
        `  SUPABASE_SERVICE_ROLE_KEY       — Supabase service-role key (server only)\n` +
        `  RESEND_API_KEY                  — Resend email API key (server only)\n` +
        `  ADMIN_EMAIL                     — Admin notification email (server only)\n` +
        `  WHATSAPP_NUMBER                 — WhatsApp number without + e.g. 919XXXXXXXXX\n` +
        `  NEXT_PUBLIC_SITE_URL            — Full site URL e.g. https://hawklab.in\n`,
    )
  }
  return value
}

// ── Public (NEXT_PUBLIC_) — baked in at build time ────────────────────────────
// Safe to access at module level; default to '' so build doesn't crash.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? process.env.WHATSAPP_NUMBER ?? ''
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hawklab.in'

// ── Server-only — call inside request handlers / server functions ─────────────
// NEVER call these at module scope (they throw if env var is absent).

/** Supabase service-role key — server only */
export function getServiceRoleKey(): string {
  return requireEnv('SUPABASE_SERVICE_ROLE_KEY')
}

/** Resend API key — server only (optional, mocks if missing) */
export function getResendApiKey(): string {
  return process.env.RESEND_API_KEY || ''
}

/** Admin notification email — server only */
export function getAdminEmail(): string {
  return requireEnv('ADMIN_EMAIL')
}
