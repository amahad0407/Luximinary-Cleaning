'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FloatingQuoteButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToContact() {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <button
      onClick={scrollToContact}
      aria-label="Get a free quote"
      className={cn(
        'fixed bottom-8 right-8 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-full btn-gold font-semibold text-sm shadow-2xl transition-all duration-300 animate-pulse-gold',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      <MessageCircle className="w-4 h-4" />
      <span className="hidden sm:block">Get Free Quote</span>
    </button>
  )
}
