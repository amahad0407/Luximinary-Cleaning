'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, 'Please tell us a bit more'),
})

type FormValues = z.infer<typeof schema>

const services = ['Residential Cleaning', 'Deep Cleaning', 'Move-In / Move-Out', 'Airbnb Cleaning', 'Office Cleaning', 'Post-Construction', 'Other']

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const field = (err: boolean) => cn(
    'w-full px-4 py-3 rounded-xl border text-sm text-[#1a1a1a] placeholder-[#aaa] outline-none transition-colors bg-white',
    err ? 'border-rose-300 focus:border-rose-400' : 'border-[#e8e4da] focus:border-[#c4973c]'
  )

  if (status === 'success') return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#f5edd8] flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-10 h-10 text-[#c4973c]" />
        </div>
        <h3 className="font-display text-3xl font-bold text-[#1a1a1a] mb-3">Quote Request Sent!</h3>
        <p className="text-[#555] mb-6">We&apos;ll reach out within a few hours with your personalised quote. We look forward to making your space shine.</p>
        <button onClick={() => setStatus('idle')} className="btn-outline-gold px-7 py-3 rounded-xl text-sm font-bold">Send Another Message</button>
      </div>
    </section>
  )

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">Get In Touch</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5">Request Your Free Quote</h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-[#555] max-w-xl mx-auto">No pressure, no obligations. Just tell us about your space and we&apos;ll craft a custom quote within a few hours.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            {[
              { icon: Phone, label: 'Phone', value: '(703) 555-0199', href: 'tel:+17035550199' },
              { icon: Mail, label: 'Email', value: 'hello@luminaryclean.com', href: 'mailto:hello@luminaryclean.com' },
              { icon: MapPin, label: 'Service Area', value: 'Arlington, VA & DMV Area', href: null },
              { icon: Clock, label: 'Hours', value: 'Mon–Sat: 8am – 7pm\nSun: 10am – 4pm', href: null },
            ].map(item => {
              const Icon = item.icon
              const content = (
                <div className="flex items-start gap-4 p-5 rounded-2xl border border-[#e8e4da] bg-[#fafaf7] hover:border-[#c4973c]/30 hover:shadow-sm transition-all group">
                  <div className="w-11 h-11 rounded-xl bg-[#f5edd8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#c4973c]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#888880] uppercase tracking-wide mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-[#1a1a1a] whitespace-pre-line group-hover:text-[#c4973c] transition-colors">{item.value}</p>
                  </div>
                </div>
              )
              return item.href ? <a key={item.label} href={item.href}>{content}</a> : <div key={item.label}>{content}</div>
            })}

            {/* Map placeholder */}
            <div className="rounded-2xl border border-[#e8e4da] h-44 bg-gradient-to-br from-[#f5edd8]/50 to-[#fafaf7] flex flex-col items-center justify-center gap-2 relative overflow-hidden">
              <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(196,151,60,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(196,151,60,0.5) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
              <MapPin className="w-7 h-7 text-[#c4973c]" />
              <p className="font-semibold text-[#1a1a1a] text-sm">Arlington, VA</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-xs text-[#c4973c] underline hover:text-[#9a7a3e] transition-colors">Open in Google Maps</a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-[#fafaf7] rounded-2xl border border-[#e8e4da] p-8">
            <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-1">Get Your Free Quote</h3>
            <p className="text-sm text-[#888880] mb-7">We respond within a few hours during business hours.</p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wide mb-1.5">Full Name *</label>
                  <input {...register('name')} placeholder="Jane Smith" className={field(!!errors.name)} />
                  {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wide mb-1.5">Email *</label>
                  <input {...register('email')} type="email" placeholder="jane@email.com" className={field(!!errors.email)} />
                  {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wide mb-1.5">Phone</label>
                  <input {...register('phone')} type="tel" placeholder="(703) 555-0000" className={field(false)} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] uppercase tracking-wide mb-1.5">Service Needed</label>
                  <select {...register('service')} className={cn(field(false), 'cursor-pointer')}>
                    <option value="">Select service…</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#555] uppercase tracking-wide mb-1.5">Tell Us About Your Space *</label>
                <textarea {...register('message')} rows={4} placeholder="Size of your home/office, special requirements, frequency needed…" className={cn(field(!!errors.message), 'resize-none')} />
                {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>}
              </div>

              {status === 'error' && <p className="text-sm text-rose-500 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">Something went wrong. Please call us directly at (703) 555-0199.</p>}

              <button type="submit" disabled={status === 'loading'}
                className="w-full btn-gold flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold disabled:opacity-60 mt-2">
                {status === 'loading' ? 'Sending…' : <><Send className="w-4 h-4" /> Request My Free Quote</>}
              </button>
              <p className="text-center text-xs text-[#aaa]">No obligation, no pressure. We&apos;ll respond within a few hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
