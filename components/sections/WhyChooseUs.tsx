import { Shield, Clock, Leaf, Eye, Calendar, ThumbsUp } from 'lucide-react'

const reasons = [
  { icon: Shield, title: 'Reliable & Insured', desc: 'Fully licensed and insured for your complete peace of mind. Every cleaner is background-checked and professionally trained.' },
  { icon: Clock, title: 'Fast Response Times', desc: 'Same-day and next-day bookings available. We respect your time — our team arrives on schedule, every time.' },
  { icon: Leaf, title: 'Eco-Friendly Products', desc: 'We use only non-toxic, environmentally safe products that are tough on dirt but gentle on your family, pets, and the planet.' },
  { icon: Eye, title: 'Attention to Detail', desc: "We clean the details others miss — baseboards, corners, vents, and fixtures. If you can see it, we'll clean it." },
  { icon: Calendar, title: 'Flexible Scheduling', desc: 'Morning, afternoon, or evening — we work around your busy life. One-time, weekly, bi-weekly, or monthly plans available.' },
  { icon: ThumbsUp, title: 'Satisfaction Guaranteed', desc: "Not satisfied? We'll come back and re-clean at no extra charge. Your happiness isn't just our goal — it's our promise." },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 bg-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          {/* Left sticky copy */}
          <div className="lg:col-span-2">
            <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">Why Choose Us</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5 leading-tight">
              The Luminary Clean Co. Difference
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-[#555] leading-relaxed mb-8">
              We don&apos;t just clean — we elevate your environment. Every visit from our team is a commitment to excellence, executed with professionalism and genuine care.
            </p>

            <div className="grid grid-cols-3 gap-5 p-6 bg-white rounded-2xl border border-[#e8e4da] shadow-sm">
              {[
                { value: '500+', label: 'Clients Served' },
                { value: '5.0★', label: 'Avg. Rating' },
                { value: '100%', label: 'Satisfaction' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-xl font-bold text-[#c4973c]">{s.value}</p>
                  <p className="text-xs text-[#888880] mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map(r => {
              const Icon = r.icon
              return (
                <div key={r.title} className="bg-white p-6 rounded-2xl border border-[#e8e4da] hover:border-[#c4973c]/40 hover:shadow-md transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-[#f5edd8] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#c4973c]" />
                  </div>
                  <h3 className="font-bold text-[#1a1a1a] mb-2">{r.title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed">{r.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
