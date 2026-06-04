'use client'

import { CheckCircle } from 'lucide-react'

const values = [
  'Boutique, owner-operated — Alexandra personally oversees every team',
  'Professional-grade equipment and premium eco-safe products',
  'Consistent same-team assignments so you always know who arrives',
  'Detailed digital checklist completed and sent after every visit',
]

export function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Visual */}
        <div className="relative order-2 lg:order-1">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#2a2010] to-[#1a1a1a] h-[480px] flex items-end shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,rgba(196,151,60,0.2),transparent)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="font-display text-5xl font-bold text-white mb-2">Luminary Clean Co.</p>
              <p className="text-xs tracking-[0.4em] text-[#c4973c] uppercase">Est. 2019</p>
            </div>
            <div className="relative w-full bg-gradient-to-t from-[#1a1a1a] to-transparent p-8">
              <p className="font-display text-lg italic text-white/80 leading-relaxed">
                &ldquo;A clean home isn&apos;t a luxury — it&apos;s the foundation of a well-lived life.&rdquo;
              </p>
              <p className="text-[#c4973c] text-sm mt-2 font-medium">— Alexandra Reed, Founder</p>
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl border border-[#e8e4da] p-5 text-center">
            <p className="font-display text-3xl font-bold text-[#c4973c]">5+</p>
            <p className="text-xs text-[#888880] mt-0.5">Years Serving<br />the DMV Area</p>
          </div>
        </div>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">About Us</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5 leading-tight">
            Built on Trust,<br />Driven by Excellence
          </h2>
          <div className="divider-gold mb-8" />
          <div className="space-y-4 text-[#555] leading-relaxed mb-8">
            <p>
              Luminary Clean Co. was founded in 2019 by Alexandra Reed with a simple but powerful vision: to provide the kind of meticulous, caring clean that most people only dream about — delivered consistently, professionally, and with genuine pride in the work.
            </p>
            <p>
              What started as a one-woman operation has grown into a trusted team of certified cleaning professionals, all trained to Luminary Clean Co. exacting standards. Every product we use is eco-friendly and safe. Every cleaner we send has been background-checked and personally vetted.
            </p>
            <p>
              We serve homeowners, busy professionals, Airbnb hosts, real estate agents, and small businesses across Arlington, VA and the greater DMV area — always with the same unwavering commitment to quality.
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {values.map(v => (
              <li key={v} className="flex items-start gap-3 text-sm text-[#444]">
                <CheckCircle className="w-5 h-5 text-[#c4973c] shrink-0 mt-0.5" />
                {v}
              </li>
            ))}
          </ul>

          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-gold inline-block px-8 py-4 rounded-xl text-sm font-bold">
            Book Your First Cleaning
          </a>
        </div>
      </div>
    </section>
  )
}
