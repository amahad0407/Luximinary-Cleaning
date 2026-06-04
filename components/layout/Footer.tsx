import { Sparkles, Phone, Mail, MapPin, Globe, Star, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#c8c0b0]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full btn-gold flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-none">Luminary Clean Co.</p>
                <p className="text-[10px] tracking-[0.2em] text-[#c4973c] uppercase leading-none mt-0.5">Luxury Cleaning</p>
              </div>
            </div>
            <p className="text-sm text-[#888880] leading-relaxed mb-5">
              Premium cleaning services delivered with care, precision, and an unwavering commitment to your satisfaction.
            </p>
            <div className="flex gap-3">
              {[Star, Heart, Globe].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-[#333] flex items-center justify-center text-[#888880] hover:border-[#c4973c] hover:text-[#c4973c] transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {['Services', 'About Us', 'Gallery', 'Testimonials', 'FAQ', 'Contact'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`}
                    className="text-sm text-[#888880] hover:text-[#c4973c] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Services</h3>
            <ul className="space-y-2.5">
              {['Residential Cleaning', 'Deep Cleaning', 'Move-In/Out Cleaning', 'Airbnb Cleaning', 'Office Cleaning', 'Post-Construction'].map(s => (
                <li key={s}><span className="text-sm text-[#888880]">{s}</span></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Contact</h3>
            <ul className="space-y-3 text-sm text-[#888880]">
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#c4973c] shrink-0" />
                <a href="tel:+17035550199" className="hover:text-[#c4973c] transition-colors">(703) 555-0199</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#c4973c] shrink-0" />
                <a href="mailto:hello@luminaryclean.com" className="hover:text-[#c4973c] transition-colors">hello@luminaryclean.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#c4973c] shrink-0 mt-0.5" />
                <span>Arlington, VA &amp; Surrounding Areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#2e2e2e] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#555]">
          <p>&copy; {new Date().getFullYear()} Luminary Clean Co.. All rights reserved.</p>
          <p>Designed by My Portfolio Studio</p>
        </div>
      </div>
    </footer>
  )
}
