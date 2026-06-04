'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  { q: 'What areas do you serve?', a: "We serve Arlington, VA and the surrounding DMV area including Falls Church, McLean, Tysons, Alexandria, Rosslyn, and more. Not sure if we cover your area? Give us a call!" },
  { q: 'Are your cleaning products safe for children and pets?', a: "Absolutely. We use only non-toxic, eco-certified cleaning products that are safe for children, pets, and people with sensitivities. We never use harsh chemicals unless specifically requested." },
  { q: 'Do I need to be home during the cleaning?', a: "No — most of our clients provide entry instructions and are away during service. We are fully insured and background-checked. Many clients give us a spare key or door code for regular visits." },
  { q: 'How do you price your services?', a: "Pricing is based on the size of the space, the type of service, and frequency. We provide free, no-obligation quotes with complete transparency — no hidden fees, ever. Contact us for your custom quote." },
  { q: 'What is your cancellation policy?', a: "We ask for at least 24 hours notice to cancel or reschedule at no charge. Cancellations within 24 hours may be subject to a small fee. We understand life happens and always try to be flexible." },
  { q: 'Do you bring your own equipment and supplies?', a: "Yes — we arrive fully equipped with professional-grade equipment and all necessary cleaning products. If you prefer we use your supplies for specific items, just let us know in advance." },
  { q: 'What if I am not satisfied with the cleaning?', a: "Your satisfaction is guaranteed. If you are not completely happy with any aspect of our service, contact us within 24 hours and we will return to re-clean the area at absolutely no extra charge." },
  { q: 'How do I book a recurring service?', a: "Simply request your first cleaning through our contact form or by phone, and let us know you are interested in recurring service. We offer weekly, bi-weekly, and monthly plans with discounted rates for regular clients." },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 bg-[#fafaf7]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">FAQ</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5">Common Questions</h2>
          <div className="divider-gold mx-auto" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={cn('rounded-2xl border transition-all duration-300', open === i ? 'border-[#c4973c]/40 bg-white shadow-sm' : 'border-[#e8e4da] bg-white hover:border-[#c4973c]/20')}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4">
                <span className="font-semibold text-[#1a1a1a] text-sm leading-relaxed">{faq.q}</span>
                <span className={cn('w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors', open === i ? 'bg-[#c4973c] text-white' : 'bg-[#f5edd8] text-[#c4973c]')}>
                  {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-[#666] leading-relaxed border-t border-[#f5edd8] pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-[#888] mb-4">Still have questions?</p>
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-outline-gold inline-block px-8 py-3.5 rounded-xl text-sm font-bold">
            Contact Us Directly
          </a>
        </div>
      </div>
    </section>
  )
}
