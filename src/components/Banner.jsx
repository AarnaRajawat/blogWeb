import React from 'react'
import { Sparkles, TrendingUp, Users } from 'lucide-react'

export default function Banner() {
  return (
    <section className="relative overflow-hidden rounded-3xl mb-12 py-16 px-8 md:px-16 border border-slate-900/60 bg-gradient-to-br from-slate-950 via-purple-950/10 to-slate-950">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl flex flex-col items-start text-left">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-violet-400 tracking-wider uppercase mb-6 animate-pulse">
          <Sparkles size={12} />
          <span>Curated Insights & Thoughts</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight text-white mb-6 leading-[1.1]">
          Where technology <br />
          meets <span className="text-gradient">creative design.</span>
        </h1>

        {/* Hero Excerpt */}
        <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl font-light">
          Deep-dives into modern frontend systems, spatial computing interfaces, UX design systems, and the future of web architectures.
        </p>

        {/* Stats Section */}
        <div className="flex flex-wrap gap-6 border-t border-slate-900 pt-8 w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900/80 flex items-center justify-center text-violet-400 border border-slate-800/80">
              <Users size={18} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">12,000+</p>
              <p className="text-slate-500 text-xs">Active Readers</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900/80 flex items-center justify-center text-pink-400 border border-slate-800/80">
              <TrendingUp size={18} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">180+</p>
              <p className="text-slate-500 text-xs">Resources Published</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
