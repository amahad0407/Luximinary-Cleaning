'use client'

import { Home, Zap, Truck, Building2, HardHat, Bed, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Residential Cleaning',
    description: 'Regular home cleaning tailored to your schedule. We handle every room with meticulous attention — leaving your home gleaming from floor to ceiling.',
    features: ['Weekly, Bi-weekly, or Monthly', 'All rooms & surfaces', 'Custom checklist available'],
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Zap,
    title: 'Deep Cleaning',
    description: 'A thorough top-to-bottom clean that goes far beyond the surface. Perfect for seasonal resets, spring cleaning, or simply starting fresh.',
    features: ['Inside appliances & cabinets', 'Grout & tile scrubbing', 'Baseboards & vents'],
    color: 'bg-[#f5edd8] text-[#c4973c]',
    featured: true,
  },
  {
    icon: Truck,
    title: 'Move-In / Move-Out',
    description: 'Start fresh in your new home or leave your old one in pristine condition. Our move cleaning ensures every corner is spotless for the next chapter.',
    features: ['Empty property specialists', 'Landlord-ready results', 'Security deposit support'],
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Bed,
    title: 'Airbnb Cleaning',
    description: 'Fast, reliable turnovers that keep your guests happy and your ratings high. We match your standards and your timeline — every single time.',
    features: ['Same-day turnover available', 'Linen change & restock', '5-star guest ready'],
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Building2,
    title: 'Office Cleaning',
    description: 'Professional commercial cleaning that creates a healthy, productive workspace. Discreet after-hours service with zero disruption to your business.',
    features: ['After-hours availability', 'Conference rooms & lobbies', 'Restroom sanitization'],
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: HardHat,
    title: 'Post-Construction',
    description: 'Eliminate dust, debris, and construction residue from your newly built or renovated space. We make it move-in ready from day one.',
    features: ['Fine dust removal', 'Window & fixture polishing', 'Floor deep cleaning'],
    color: 'bg-orange-50 text-orange-600',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">What We Offer</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5">
            Premium Cleaning Services
          </h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-[#555] max-w-2xl mx-auto text-lg leading-relaxed">
            Every service is delivered with our signature attention to detail, eco-friendly products, and a satisfaction guarantee that protects your peace of mind.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s => {
            const Icon = s.icon
            return (
              <div key={s.title}
                className={`service-card relative bg-white rounded-2xl p-7 ${s.featured ? 'ring-2 ring-[#c4973c] shadow-lg shadow-[#c4973c]/10' : ''}`}>
                {s.featured && (
                  <div className="absolute -top-3 left-6">
                    <span className="text-[9px] tracking-[0.25em] text-white uppercase font-bold bg-[#c4973c] px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#1a1a1a] mb-3">{s.title}</h3>
                <p className="text-sm text-[#666] leading-relaxed mb-5">{s.description}</p>
                <ul className="space-y-2 mb-6">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#555]">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c4973c] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact"
                  onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#c4973c] hover:gap-2.5 transition-all group">
                  Get a Quote <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
