'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const transformations = [
  {
    room: 'Kitchen',
    before: { label: 'Before', bg: 'from-yellow-900/30 via-orange-800/20 to-stone-700/30', desc: 'Grease, grime & clutter' },
    after: { label: 'After', bg: 'from-blue-50 via-white to-slate-50', desc: 'Sparkling & sanitized' },
  },
  {
    room: 'Bathroom',
    before: { label: 'Before', bg: 'from-stone-700/30 via-gray-600/20 to-slate-700/30', desc: 'Soap scum & hard water stains' },
    after: { label: 'After', bg: 'from-cyan-50 via-white to-sky-50', desc: 'Pristine & polished' },
  },
  {
    room: 'Living Room',
    before: { label: 'Before', bg: 'from-amber-800/20 via-stone-600/20 to-gray-700/20', desc: 'Dusty & disorganized' },
    after: { label: 'After', bg: 'from-slate-50 via-white to-gray-50', desc: 'Fresh & immaculate' },
  },
  {
    room: 'Office Space',
    before: { label: 'Before', bg: 'from-zinc-700/20 via-stone-600/20 to-gray-800/20', desc: 'Cluttered & unhygienic' },
    after: { label: 'After', bg: 'from-indigo-50 via-white to-blue-50', desc: 'Clean & professional' },
  },
]

function TransformCard({ t }: { t: typeof transformations[0] }) {
  const [showAfter, setShowAfter] = useState(false)
  const current = showAfter ? t.after : t.before

  return (
    <div className="rounded-2xl overflow-hidden border border-[#e8e4da] shadow-sm hover:shadow-lg transition-shadow">
      {/* Visual */}
      <div
        className={cn('h-52 bg-gradient-to-br flex flex-col items-center justify-center cursor-pointer transition-all duration-500 relative', current.bg)}
        onClick={() => setShowAfter(!showAfter)}
      >
        <div className="absolute top-3 left-3">
          <span className={cn('text-[9px] tracking-[0.3em] uppercase font-bold px-2.5 py-1 rounded-full',
            showAfter ? 'bg-[#c4973c] text-white' : 'bg-[#1a1a1a]/70 text-white')}>
            {current.label}
          </span>
        </div>
        <p className="text-4xl mb-2">{showAfter ? '✨' : '🧹'}</p>
        <p className="text-sm text-center font-medium px-4" style={{ color: showAfter ? '#555' : '#aaa' }}>
          {current.desc}
        </p>
        <p className="text-[9px] tracking-widest uppercase mt-3 opacity-60" style={{ color: showAfter ? '#555' : '#999' }}>
          Click to see {showAfter ? 'before' : 'after'}
        </p>
      </div>

      {/* Label */}
      <div className="px-5 py-4 bg-white flex items-center justify-between">
        <div>
          <p className="font-semibold text-[#1a1a1a] text-sm">{t.room}</p>
          <p className="text-xs text-[#888880] mt-0.5">{current.desc}</p>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => setShowAfter(false)}
            className={cn('px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wide uppercase transition-all',
              !showAfter ? 'bg-[#1a1a1a] text-white' : 'bg-[#f5f5f5] text-[#888]')}>
            Before
          </button>
          <button onClick={() => setShowAfter(true)}
            className={cn('px-2.5 py-1 rounded-full text-[9px] font-bold tracking-wide uppercase transition-all',
              showAfter ? 'bg-[#c4973c] text-white' : 'bg-[#f5f5f5] text-[#888]')}>
            After
          </button>
        </div>
      </div>
    </div>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.5em] text-[#c4973c] uppercase font-semibold mb-4">Transformations</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-5">Before &amp; After Gallery</h2>
          <div className="divider-gold mx-auto mb-5" />
          <p className="text-[#555] max-w-xl mx-auto">Click each card to toggle between before and after. The results speak for themselves.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {transformations.map(t => <TransformCard key={t.room} t={t} />)}
        </div>

        <div className="text-center mt-10">
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-gold inline-block px-8 py-4 rounded-xl text-sm font-bold">
            Get Your Space Transformed
          </a>
        </div>
      </div>
    </section>
  )
}
