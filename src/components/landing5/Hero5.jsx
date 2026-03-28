import React from 'react';

const Hero5 = () => {
  return (
    <section className="min-h-screen max-w-5xl mx-auto flex items-center relative pt-20">
      {/* Subtle Grid Background */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="px-6 py-20">
        <div>
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 mb-8 font-mono text-xs">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-slate-600">150+ institutions using campusbook</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-slate-900 leading-[1.15] tracking-tight mb-6">
            Resource booking
            <span className="block text-slate-400">without the chaos</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-slate-500 max-w-xl mb-10 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            A simple, elegant way to manage campus spaces. Real-time availability, 
            automatic conflict prevention, and zero friction for everyone involved.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <a 
              href="#cta"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Start free trial
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-200 text-slate-600 text-sm font-medium hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch demo
            </a>
          </div>

          {/* Mini Stats */}
          <div className="flex flex-wrap gap-8 pt-8 border-t border-slate-200">
            {[
              { value: '50k+', label: 'bookings/month' },
              { value: '99.9%', label: 'uptime' },
              { value: '< 3s', label: 'avg. booking time' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-2xl font-semibold text-slate-900 font-mono">{stat.value}</div>
                <div className="text-xs text-slate-400 font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Code-like Visual */}
        <div className="mt-16 md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:w-96">
          <div className="bg-slate-900 p-6 font-mono text-sm shadow-2xl">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-500 text-xs ml-2">booking.json</span>
            </div>
            <div className="space-y-1 text-xs">
              <div><span className="text-slate-500">{'{'}</span></div>
              <div className="pl-4">
                <span className="text-emerald-400">"resource"</span>
                <span className="text-slate-400">: </span>
                <span className="text-amber-300">"Conference Room A"</span>
                <span className="text-slate-500">,</span>
              </div>
              <div className="pl-4">
                <span className="text-emerald-400">"date"</span>
                <span className="text-slate-400">: </span>
                <span className="text-amber-300">"2026-02-11"</span>
                <span className="text-slate-500">,</span>
              </div>
              <div className="pl-4">
                <span className="text-emerald-400">"time"</span>
                <span className="text-slate-400">: </span>
                <span className="text-amber-300">"14:00-16:00"</span>
                <span className="text-slate-500">,</span>
              </div>
              <div className="pl-4">
                <span className="text-emerald-400">"status"</span>
                <span className="text-slate-400">: </span>
                <span className="text-emerald-400">"confirmed"</span>
                <span className="text-slate-500">,</span>
              </div>
              <div className="pl-4">
                <span className="text-emerald-400">"conflicts"</span>
                <span className="text-slate-400">: </span>
                <span className="text-cyan-400">0</span>
              </div>
              <div><span className="text-slate-500">{'}'}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero5;
