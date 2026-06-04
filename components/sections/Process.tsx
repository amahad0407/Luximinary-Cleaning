'use client'

import { ClipboardList, CalendarCheck, Sparkles } from 'lucide-react'

const steps = [
  { num: '01', icon: ClipboardList, title: 'Request a Quote', desc: "Fill out our quick form or give us a call. We'll provide a transparent, no-obligation quote tailored to your space and specific needs." },
  { num: '02', icon: CalendarCheck, title: 'Schedule Service', desc: "Pick a date and time that works for your schedule. We'll confirm your booking instantly and send reminders so you're always prepared." },
  { num: '03', icon: Sparkles, title: 'Enjoy a Spotless Space', desc: "Sit back and relax. Our professionals arrive on time, work their magic, and leave your space immaculate — guaranteed." },
]

export function Process() {
  return (
    <section className="py-24 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">How It Works</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5">
            Three Simple Steps
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-[#888880] max-w-xl mx-auto">Booking a premium clean is effortless. Here&apos;s exactly what to expect from first contact to a spotless result.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-[#c4973c]/30 via-[#c4973c] to-[#c4973c]/30" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.num} className="relative text-center">
                <div className="relative inline-flex w-24 h-24 rounded-2xl btn-gold items-center justify-center mb-6 shadow-xl shadow-[#c4973c]/20 mx-auto">
                  <Icon className="w-10 h-10 text-white" />
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-white border-2 border-[#c4973c] text-[#c4973c] text-xs font-extrabold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-[#888880] text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-14">
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-gold inline-block px-10 py-4 rounded-xl text-sm font-bold shadow-xl shadow-[#c4973c]/30">
            Start Your Journey
          </a>
        </div>
      </div>
    </section>
  )
}
