'use client'

import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check, CalendarCheck, MessageCircle, CheckCircle2, Copy, CheckCheck,
  Zap, Clock, Leaf,
} from 'lucide-react'
import { bookingSchema, type BookingFormData } from '@/lib/validations'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import ServiceIcon from '@/components/ui/ServiceIcon'
import { toast } from 'sonner'

/* ─────────────────────────── constants ─────────────────────────── */

const SERVICES = [
  { id: 'hardware-sales',       label: 'Hardware Sales',      category: 'hardware' },
  { id: 'laptop-repair',        label: 'Laptop & PC Repair',  category: 'hardware' },
  { id: 'it-support-amc',       label: 'IT Support / AMC',    category: 'support'  },
  { id: 'software-development', label: 'Software Dev',        category: 'software' },
  { id: 'website-development',  label: 'Website Development',  category: 'software' },
  { id: 'crm-ecommerce-development', label: 'CRM & E-commerce Dev', category: 'software' },
  { id: 'automation-ai',        label: 'Automation & AI',     category: 'software' },
  { id: 'cloud-networking',     label: 'Cloud & Networking',  category: 'support'  },
  { id: 'cctv-intercom',        label: 'CCTV & Intercom',     category: 'security' },
  { id: 'server-setup',         label: 'Server Setup',        category: 'hardware' },
]

const HARDWARE_SERVICES = new Set(['hardware-sales', 'laptop-repair', 'server-setup'])

const URGENCY = [
  { id: 'critical', label: 'Critical',  desc: 'Same day',    icon: Zap,   color: 'text-red-400' },
  { id: 'soon',     label: 'Soon',      desc: 'Within 3 days', icon: Clock, color: 'text-[var(--hawk-amber)]' },
  { id: 'flexible', label: 'Flexible',  desc: 'Any time',    icon: Leaf,  color: 'text-green-400' },
] as const

const TIME_SLOTS = ['9 AM – 12 PM', '12 PM – 3 PM', '3 PM – 6 PM', '6 PM – 8 PM']

const STEPS = ['Service', 'Details', 'Contact', 'Review']

type FormState = Partial<BookingFormData>

/* ──────────────────────────── component ────────────────────────── */

export default function BookingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormState>({})
  const [urgency, setUrgency] = useState<'critical' | 'soon' | 'flexible'>('flexible')
  const [timeSlot, setTimeSlot] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ ticket_no: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [today, setToday] = useState('')

  useEffect(() => { setToday(new Date().toISOString().split('T')[0]) }, [])

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: formData,
  })

  /* confetti helper */
  const fireConfetti = useCallback(async () => {
    const confetti = (await import('canvas-confetti')).default
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.55 }, colors: ['#185FA5', '#EF9F27', '#ffffff'] })
  }, [])

  function selectService(id: string) {
    setFormData((prev) => ({ ...prev, service_type: id }))
    setStep(2)
  }

  async function handleStep2Next() {
    const valid = await trigger(['issue_description'])
    if (valid) {
      const v = getValues()
      setFormData((prev) => ({
        ...prev,
        device_brand: v.device_brand,
        device_model: v.device_model,
        issue_description: v.issue_description,
        urgency,
      }))
      setStep(3)
    }
  }

  async function handleStep3Next() {
    const valid = await trigger(['name', 'email', 'phone'])
    if (valid) {
      const v = getValues()
      setFormData((prev) => ({
        ...prev,
        name: v.name,
        email: v.email,
        phone: v.phone,
        preferred_date: v.preferred_date,
        time_slot: timeSlot || undefined,
        notes: v.notes,
      }))
      setStep(4)
    }
  }

  async function onSubmit() {
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, urgency, time_slot: timeSlot }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Submission failed')
      setResult({ ticket_no: data.ticket_no })
      fireConfetti()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsSubmitting(false)
    }
  }

  function resetForm() {
    setStep(1); setFormData({}); setResult(null)
    setUrgency('flexible'); setTimeSlot(''); setCopied(false)
  }

  function copyTicket(ticket: string) {
    navigator.clipboard.writeText(ticket).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  /* ────────────── success screen ────────────── */
  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="w-16 h-16 rounded-full bg-[var(--hawk-faint)] flex items-center justify-center mx-auto mb-5"
        >
          <CheckCircle2 className="w-8 h-8 text-[var(--hawk-blue)]" />
        </motion.div>

        <h2 className="font-display text-2xl font-bold text-[var(--fg)] mb-2">Booking Confirmed!</h2>
        <p className="t-muted mb-6">Our team will contact you within 2 hours on your phone.</p>

        {/* ticket */}
        <div className="card-grad rounded-xl px-6 py-4 mb-6 inline-block">
          <p className="text-xs t-label mb-1">Your Ticket Number</p>
          <div className="flex items-center gap-3 justify-center">
            <span className="font-mono text-2xl font-bold text-[var(--hawk-amber)]">{result.ticket_no}</span>
            <button
              onClick={() => copyTicket(result.ticket_no)}
              className="text-[var(--fg-muted)] hover:text-[var(--hawk-amber)] transition-colors"
            >
              {copied ? <CheckCheck className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* what's next */}
        <div className="card p-4 text-left mb-7 space-y-2">
          <p className="text-xs t-label mb-2">What happens next</p>
          {['Our team receives your booking instantly', 'We call/WhatsApp you to confirm a slot', 'Technician arrives or remote session begins'].map((s, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-[var(--fg-muted)]">
              <span className="w-5 h-5 rounded-full bg-[var(--hawk-faint)] text-[var(--hawk-blue)] text-xs flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
              {s}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={resetForm} className="btn-ghost px-6 py-2">Book Another</button>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919500618899'}?text=Hi%20HawkLab%2C%20my%20ticket%20is%20${result.ticket_no}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-green-600 hover:bg-green-500 text-white text-sm font-medium transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      </motion.div>
    )
  }

  /* ────────────── step indicator ────────────── */
  const progressPct = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="card p-6 md:p-8">
      {/* Step nodes + progress line */}
      <div className="relative flex items-center justify-between mb-10 px-2">
        {/* track */}
        <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 h-0.5 bg-[var(--border)]" aria-hidden />
        {/* fill */}
        <motion.div
          className="absolute left-2 top-1/2 -translate-y-1/2 h-0.5 bg-[var(--hawk-blue)] origin-left"
          style={{ width: `${progressPct}%` }}
          transition={{ duration: 0.4 }}
          aria-hidden
        />
        {STEPS.map((label, i) => {
          const idx = i + 1
          const done = step > idx
          const active = step === idx
          return (
            <div key={label} className="relative flex flex-col items-center gap-1.5 z-10">
              <motion.div
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                  done
                    ? 'bg-[var(--hawk-blue)] border-[var(--hawk-blue)] text-white'
                    : active
                    ? 'bg-[var(--bg-card)] border-[var(--hawk-blue)] text-[var(--hawk-blue)]'
                    : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--fg-muted)]'
                }`}
                animate={active ? { boxShadow: '0 0 0 4px rgba(24,95,165,0.2)' } : { boxShadow: 'none' }}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : idx}
              </motion.div>
              <span className={`text-[10px] font-medium hidden sm:block ${active ? 'text-[var(--hawk-blue)]' : 't-muted'}`}>
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <AnimatePresence mode="wait">

        {/* ── STEP 1: Select Service ── */}
        {step === 1 && (
          <motion.div key="s1" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
            <h3 className="font-display text-lg font-semibold text-[var(--fg)] mb-5 text-center">
              What do you need help with?
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {SERVICES.map(({ id, label }) => {
                const selected = formData.service_type === id
                return (
                  <button
                    key={id}
                    onClick={() => selectService(id)}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 text-center ${
                      selected
                        ? 'border-[var(--hawk-blue)] bg-[var(--hawk-faint)] text-[var(--hawk-blue)]'
                        : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--fg)] hover:border-[var(--hawk-blue)]/40 hover:bg-[var(--bg-card-2)]'
                    }`}
                  >
                    <ServiceIcon slug={id} iconSize={22} />
                    <span className="text-xs font-medium leading-tight">{label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}

        {/* ── STEP 2: Device & Issue ── */}
        {step === 2 && (
          <motion.div key="s2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="space-y-5">
            <h3 className="font-display text-lg font-semibold text-[var(--fg)]">Tell us about the issue</h3>

            {HARDWARE_SERVICES.has(formData.service_type ?? '') && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="device_brand">Device Brand</Label>
                  <Input id="device_brand" placeholder="Dell, HP, Lenovo…" defaultValue={formData.device_brand} {...register('device_brand')} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="device_model">Device Model</Label>
                  <Input id="device_model" placeholder="Inspiron 15 3000" defaultValue={formData.device_model} {...register('device_model')} />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="issue_description">Issue Description *</Label>
              <Textarea
                id="issue_description"
                rows={4}
                placeholder="Describe the problem as clearly as possible…"
                defaultValue={formData.issue_description}
                {...register('issue_description')}
                className={errors.issue_description ? 'border-red-500' : ''}
              />
              {errors.issue_description && <p className="text-red-400 text-xs">{errors.issue_description.message}</p>}
            </div>

            {/* Urgency pills */}
            <div>
              <Label className="block mb-2">How urgent is this?</Label>
              <div className="flex gap-3 flex-wrap">
                {URGENCY.map(({ id, label, desc, icon: Icon, color }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setUrgency(id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-all ${
                      urgency === id
                        ? 'border-[var(--hawk-blue)] bg-[var(--hawk-faint)] text-[var(--fg)]'
                        : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--hawk-blue)]/40'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${color}`} />
                    <span>{label}</span>
                    <span className="text-xs t-muted hidden sm:inline">· {desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" className="btn-ghost px-6 py-2" onClick={() => setStep(1)}>Back</button>
              <button type="button" className="btn-primary px-6 py-2 flex-1 sm:flex-none" onClick={handleStep2Next}>Next →</button>
            </div>
          </motion.div>
        )}

        {/* ── STEP 3: Contact ── */}
        {step === 3 && (
          <motion.div key="s3" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="space-y-5">
            <h3 className="font-display text-lg font-semibold text-[var(--fg)]">Your contact details</h3>

            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name *</Label>
              <Input id="name" placeholder="Your name" defaultValue={formData.name} {...register('name')} className={errors.name ? 'border-red-500' : ''} />
              {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Mobile Number *</Label>
              <div className="flex">
                <span className="flex items-center px-3 bg-[var(--bg-card-2)] border border-r-0 border-[var(--border)] rounded-l-md text-sm t-muted select-none">+91</span>
                <Input
                  id="phone"
                  placeholder="10-digit mobile"
                  defaultValue={formData.phone}
                  {...register('phone')}
                  className={`rounded-l-none ${errors.phone ? 'border-red-500' : ''}`}
                />
              </div>
              {errors.phone && <p className="text-red-400 text-xs">{errors.phone.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="you@email.com" defaultValue={formData.email} {...register('email')} className={errors.email ? 'border-red-500' : ''} />
              {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="preferred_date">Preferred Date</Label>
                <Input id="preferred_date" type="date" min={today} defaultValue={formData.preferred_date} {...register('preferred_date')} />
              </div>
              <div className="space-y-1.5">
                <Label>Time Slot</Label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-10 rounded-md border border-[var(--border)] bg-[var(--bg-card)] px-3 text-sm text-[var(--fg)] focus:outline-none focus:ring-2 focus:ring-[var(--hawk-blue)]/40"
                >
                  <option value="">Any time</option>
                  {TIME_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea id="notes" rows={2} placeholder="Anything else we should know?" defaultValue={formData.notes} {...register('notes')} />
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" className="btn-ghost px-6 py-2" onClick={() => setStep(2)}>Back</button>
              <button type="button" className="btn-primary px-6 py-2 flex-1 sm:flex-none" onClick={handleStep3Next}>Review →</button>
            </div>
          </motion.div>
        )}

        {/* ── STEP 4: Review & Confirm ── */}
        {step === 4 && (
          <motion.div key="s4" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
            <h3 className="font-display text-lg font-semibold text-[var(--fg)] mb-5">Review your booking</h3>

            <div className="card-grad rounded-xl divide-y divide-[var(--border)] mb-6">
              {[
                { label: 'Service', value: SERVICES.find(s => s.id === formData.service_type)?.label ?? formData.service_type, goto: 1 },
                ...(formData.device_brand ? [{ label: 'Device', value: `${formData.device_brand} ${formData.device_model ?? ''}`.trim(), goto: 2 }] : []),
                { label: 'Issue', value: formData.issue_description, goto: 2 },
                { label: 'Urgency', value: URGENCY.find(u => u.id === urgency)?.label, goto: 2 },
                { label: 'Name', value: formData.name, goto: 3 },
                { label: 'Phone', value: `+91 ${formData.phone}`, goto: 3 },
                { label: 'Email', value: formData.email, goto: 3 },
                ...(formData.preferred_date ? [{ label: 'Date', value: formData.preferred_date + (timeSlot ? ` · ${timeSlot}` : ''), goto: 3 }] : []),
                ...(formData.notes ? [{ label: 'Notes', value: formData.notes, goto: 3 }] : []),
              ].map(({ label, value, goto }) => (
                <div key={label} className="flex items-start justify-between gap-4 px-5 py-3">
                  <div>
                    <p className="text-xs t-label">{label}</p>
                    <p className="text-sm text-[var(--fg)] mt-0.5 line-clamp-2">{value}</p>
                  </div>
                  <button onClick={() => setStep(goto)} className="text-xs text-[var(--hawk-blue)] hover:underline shrink-0 mt-1">Edit</button>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button type="button" className="btn-ghost px-6 py-2" onClick={() => setStep(3)}>Back</button>
              <button
                type="button"
                className="btn-amber px-6 py-2 flex-1 flex items-center justify-center gap-2 font-medium disabled:opacity-60"
                disabled={isSubmitting}
                onClick={handleSubmit(onSubmit)}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Confirming…
                  </>
                ) : (
                  <>
                    <CalendarCheck className="w-4 h-4" />
                    Confirm Booking
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
