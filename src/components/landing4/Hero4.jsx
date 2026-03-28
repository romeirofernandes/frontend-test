import React from 'react';

const Hero4 = () => {
  return (
    <section className="max-w-5xl mx-auto min-h-screen bg-[#0a0a0a] flex items-center relative pt-20">
      {/* Subtle Gradient Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(6, 182, 212, 0.15), transparent)'
        }}
      />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="w-full px-6 py-20 relative">
        <div>
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/5 mb-8 font-mono text-xs">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
            <span className="text-zinc-400">system status: operational</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.1] tracking-tight mb-6">
            Campus booking
            <span className="block text-zinc-600">made invisible</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-zinc-500 max-w-xl mb-10 leading-relaxed">
            A system so simple it disappears. Real-time availability, zero conflicts, 
            seamless experience. Just book and go.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <a 
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan-500 text-black text-sm font-medium hover:bg-cyan-400 transition-colors"
            >
              Start free trial
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/10 text-zinc-400 text-sm font-medium hover:border-white/20 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch demo
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 pt-8 border-t border-white/10">
            {[
              { value: '150+', label: 'institutions' },
              { value: '99.9%', label: 'uptime' },
              { value: '< 3s', label: 'avg. booking' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-2xl font-semibold text-white font-mono">{stat.value}</div>
                <div className="text-xs text-zinc-600 font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal Visual */}
        <div className="mt-16 lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-96 lg:mt-0">
          <div className="bg-[#111] border border-white/10 p-6 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="text-zinc-600 text-xs ml-2">~/booking.sh</span>
            </div>
            <div className="space-y-2 text-xs">
              <div><span className="text-cyan-500">$</span> <span className="text-zinc-500">campusbook book --room A</span></div>
              <div className="text-zinc-600">Checking availability...</div>
              <div className="text-green-400">✓ Room available</div>
              <div className="text-zinc-600">Creating reservation...</div>
              <div className="text-green-400">✓ Booking confirmed</div>
              <div className="mt-4 text-cyan-500">→ Conference Room A booked for 2pm-4pm</div>
              <div className="text-zinc-600 mt-2">Time elapsed: 1.2s</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero4;
