import { Star, Quote } from 'lucide-react'

const reviews = [
  { name: 'Amanda P.', role: 'Homeowner · Arlington, VA', initials: 'AP', color: 'bg-[#f5edd8] text-[#c4973c]', rating: 5, service: 'Deep Cleaning', text: "Luminary Clean Co. team transformed my home. I have tried many cleaning services over the years and nothing compares. Every single corner was spotless. My grout has never looked this clean. Worth every penny — I booked recurring monthly service on the spot." },
  { name: 'James & Priya M.', role: 'Airbnb Hosts · McLean, VA', initials: 'JP', color: 'bg-blue-50 text-blue-600', rating: 5, service: 'Airbnb Cleaning', text: "Our Airbnb went from a 4.6 to a consistent 5.0 after we switched to Luminary Clean Co.. Guests comment on the cleanliness in almost every review now. The turnovers are fast, thorough, and the team communicates beautifully. Absolutely game-changing." },
  { name: 'Rebecca T.', role: 'Real Estate Agent · Tysons, VA', initials: 'RT', color: 'bg-emerald-50 text-emerald-600', rating: 5, service: 'Move-Out Cleaning', text: "I now recommend Luminary Clean Co. to every one of my clients before a listing. The move-out cleans are incredible — we have gotten the full security deposit back every single time. Professional, punctual, and the communication is excellent throughout." },
  { name: 'David K.', role: 'Small Business Owner · Rosslyn, VA', initials: 'DK', color: 'bg-violet-50 text-violet-600', rating: 5, service: 'Office Cleaning', text: "Our office has never looked more professional. Luminary Clean Co. team comes in after hours and leaves our space immaculate every time. My employees have noticed and commented. It sets the tone for the entire workday. Highly recommend for any business." },
  { name: 'Sophia L.', role: 'Busy Professional · Falls Church, VA', initials: 'SL', color: 'bg-rose-50 text-rose-600', rating: 5, service: 'Residential Weekly', text: "Having Luminary Clean Co. come weekly has genuinely changed my quality of life. I work long hours and coming home to a perfectly clean space every week is priceless. The team is trustworthy, consistent, and always goes above what is expected." },
]

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-[#c4973c] text-[#c4973c]" />)}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">Client Love</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5">What Our Clients Say</h2>
          <div className="divider-gold mx-auto mb-5" />
          <div className="flex items-center justify-center gap-3">
            <Stars />
            <span className="font-semibold text-[#333]">5.0 out of 5</span>
            <span className="text-[#888] text-sm">· 200+ Google reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.slice(0, 3).map(r => (
            <div key={r.name} className="p-7 rounded-2xl border border-[#e8e4da] bg-[#fafaf7] hover:shadow-lg hover:border-[#c4973c]/30 transition-all duration-300 flex flex-col">
              <Quote className="w-8 h-8 text-[#c4973c]/20 mb-3" />
              <Stars />
              <p className="mt-4 text-sm text-[#555] leading-relaxed flex-1 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#e8e4da]">
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-xs font-bold shrink-0`}>{r.initials}</div>
                <div>
                  <p className="text-sm font-semibold text-[#1a1a1a]">{r.name}</p>
                  <p className="text-xs text-[#888880]">{r.role}</p>
                </div>
                <span className="ml-auto text-[9px] tracking-wide text-[#c4973c] bg-[#f5edd8] px-2 py-0.5 rounded-full font-medium">{r.service}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 2 wide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {reviews.slice(3).map(r => (
            <div key={r.name} className="p-7 rounded-2xl border border-[#e8e4da] bg-[#fafaf7] hover:shadow-lg hover:border-[#c4973c]/30 transition-all duration-300 flex flex-col">
              <Quote className="w-8 h-8 text-[#c4973c]/20 mb-3" />
              <Stars />
              <p className="mt-4 text-sm text-[#555] leading-relaxed flex-1 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[#e8e4da]">
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-xs font-bold shrink-0`}>{r.initials}</div>
                <div>
                  <p className="text-sm font-semibold text-[#1a1a1a]">{r.name}</p>
                  <p className="text-xs text-[#888880]">{r.role}</p>
                </div>
                <span className="ml-auto text-[9px] tracking-wide text-[#c4973c] bg-[#f5edd8] px-2 py-0.5 rounded-full font-medium">{r.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
