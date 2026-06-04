'use client'

import { Star, Shield, Award, Clock } from 'lucide-react'

const stats = [
  { icon: Star, value: '5.0', label: 'Average Rating' },
  { icon: Shield, value: '100%', label: 'Insured & Licensed' },
  { icon: Award, value: '500+', label: 'Happy Clients' },
  { icon: Clock, value: '5yr+', label: 'Experience' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fafaf7] via-white to-[#f5edd8]" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-[#f5edd8]/60 blur-3xl translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#f5edd8]/40 blur-3xl" />

      {/* Corner ornament top-left */}
      <div className="absolute top-24 left-8 w-20 h-20 border-l-2 border-t-2 border-[#c4973c]/20" />
      <div className="absolute bottom-16 right-8 w-20 h-20 border-r-2 border-b-2 border-[#c4973c]/20" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <div>
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c4973c]/30 bg-[#f5edd8] text-[#9a7a3e] text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c4973c] animate-pulse" />
            Premium Cleaning Service
          </div>

          <h1 className="animate-fade-up-2 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-[#1a1a1a] mb-6">
            Luminary Clean Co.<br />
            <span className="text-gold-gradient">Exceptional</span><br />
            Results.
          </h1>

          <p className="animate-fade-up-2 text-lg text-[#555] leading-relaxed mb-8 max-w-lg">
            We transform every space into a spotless sanctuary. From meticulous residential cleaning to pristine commercial environments — we deliver white-glove service every time.
          </p>

          <div className="animate-fade-up-3 flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-gold px-8 py-4 rounded-xl text-sm font-bold text-center">
              Get a Free Quote
            </a>
            <a href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-outline-gold px-8 py-4 rounded-xl text-sm font-bold text-center">
              Book a Cleaning
            </a>
          </div>

          {/* Trust row */}
          <div className="animate-fade-up-3 flex flex-wrap gap-4">
            {['Licensed & Insured', 'Satisfaction Guaranteed', 'Eco-Friendly Products'].map(t => (
              <div key={t} className="flex items-center gap-1.5 text-xs text-[#555] font-medium">
                <div className="w-4 h-4 rounded-full bg-[#f5edd8] border border-[#c4973c]/40 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c4973c]" />
                </div>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Right — visual */}
        <div className="hidden lg:block relative">
          {/* Main card */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#2e2e2e] to-[#1a1a1a] h-[520px] flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_40%,rgba(196,151,60,0.15),transparent)]" />
            <div className="text-center relative z-10 px-8">
              <div className="w-24 h-24 rounded-full btn-gold flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-4xl">✨</span>
              </div>
              <p className="font-display text-3xl font-bold text-white mb-2">Luminary Clean Co.</p>
              <p className="text-[10px] tracking-[0.4em] text-[#c4973c] uppercase mb-6">Luxury Cleaning Service</p>
              <div className="flex justify-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#c4973c] text-[#c4973c]" />
                ))}
              </div>
              <p className="text-[#888880] text-sm">Trusted by 500+ happy clients</p>
            </div>
          </div>

          {/* Floating stat cards */}
          <div className="absolute -bottom-5 -left-6 bg-white rounded-2xl shadow-xl border border-[#e8e4da] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f5edd8] flex items-center justify-center">
              <Star className="w-5 h-5 text-[#c4973c]" />
            </div>
            <div>
              <p className="text-lg font-bold text-[#1a1a1a]">5.0 ★</p>
              <p className="text-xs text-[#888880]">200+ Google Reviews</p>
            </div>
          </div>

          <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl border border-[#e8e4da] p-4 text-center">
            <p className="text-2xl font-bold text-[#c4973c]">500+</p>
            <p className="text-xs text-[#888880]">Spaces Cleaned</p>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 inset-x-0 bg-[#1a1a1a] py-5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center justify-center gap-3">
              <Icon className="w-4 h-4 text-[#c4973c] shrink-0" />
              <div className="text-left">
                <p className="text-white font-bold text-sm">{value}</p>
                <p className="text-[#888880] text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
