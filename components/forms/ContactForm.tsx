'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const SERVICE_OPTIONS = [
  'Hardware Sales',
  'Laptop & PC Repair',
  'IT Support & AMC',
  'Software Development',
  'Website Development',
  'CRM & E-commerce Development',
  'Automation & AI',
  'Cloud & Networking',
  'CCTV & Intercom',
  'Server Setup',
  'Data Recovery',
  'Product Quote',
  'Other',
]

interface ContactFormProps {
  defaultValues?: Partial<ContactFormData>
  onSuccess?: () => void
}

export default function ContactForm({ defaultValues, onSuccess }: ContactFormProps = {}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: defaultValues?.name ?? '',
      email: defaultValues?.email ?? '',
      phone: defaultValues?.phone ?? '',
      service_interest: defaultValues?.service_interest ?? '',
      message: defaultValues?.message ?? '',
    },
  })

  async function onSubmit(data: ContactFormData) {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Submission failed')
      toast.success("Message sent! We'll get back to you within 24 hours.")
      reset()
      if (onSuccess) onSuccess()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Your name"
            {...register('name')}
            className={errors.name ? 'border-red-400' : ''}
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@email.com"
            {...register('email')}
            className={errors.email ? 'border-red-400' : ''}
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input
            id="phone"
            placeholder="+91 XXXXX XXXXX"
            {...register('phone')}
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="service_interest">Service Interested In</Label>
          <select
            id="service_interest"
            {...register('service_interest')}
            className="w-full h-9 px-3 rounded-md border border-[var(--border)] bg-[var(--bg-input)] text-[var(--text)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--hawk-blue)]/30"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            <option value="" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-3)' }}>Select a service</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s} style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text)' }}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="How can we help you?"
          {...register('message')}
          className={errors.message ? 'border-red-400' : ''}
        />
        {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        className="w-full rounded-full font-medium"
        style={{ background: '#185FA5', color: 'white' }}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
