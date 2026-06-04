'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Sparkles, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleNavClick(href: string) {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={cn(
      'fixed top-0 inset-x-0 z-50 transition-all duration-400',
      scrolled || menuOpen
        ? 'bg-white/98 backdrop-blur-xl shadow-md border-b border-[#e8e4da]'
        : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer">
          <div className="w-9 h-9 rounded-full btn-gold flex items-center justify-center shadow-md">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-display font-bold text-[#1a1a1a] text-base leading-none">Luminary Clean Co.</p>
            <p className="text-[10px] tracking-[0.2em] text-[#c4973c] uppercase leading-none mt-0.5">Luxury Cleaning</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <button key={link.href} onClick={() => handleNavClick(link.href)}
              className="text-sm font-medium text-[#333] hover:text-[#c4973c] transition-colors tracking-wide">
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+17035550199" className="flex items-center gap-1.5 text-sm font-medium text-[#333] hover:text-[#c4973c] transition-colors">
            <Phone className="w-3.5 h-3.5" /> (703) 555-0199
          </a>
          <button onClick={() => handleNavClick('#contact')}
            className="btn-gold px-5 py-2.5 rounded-lg text-sm font-semibold">
            Get Free Quote
          </button>
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-3">
          <a href="tel:+17035550199" className="btn-gold px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" /> Call
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg text-[#333] hover:bg-[#f5edd8] transition-colors">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#e8e4da] px-6 pb-6 space-y-1">
          {navLinks.map(link => (
            <button key={link.href} onClick={() => handleNavClick(link.href)}
              className="block w-full text-left py-3 text-sm font-medium text-[#333] hover:text-[#c4973c] border-b border-[#f5edd8] transition-colors">
              {link.label}
            </button>
          ))}
          <div className="pt-3">
            <button onClick={() => handleNavClick('#contact')}
              className="btn-gold w-full py-3 rounded-lg text-sm font-semibold">
              Get Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
