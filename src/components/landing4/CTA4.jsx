import React from 'react';

const CTA4 = () => {
  return (
    <section id="cta" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Visual */}
        <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto mb-8">
          <span className="text-cyan-500 font-mono text-2xl">→</span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-semibold text-white leading-[1.15] tracking-tight mb-4">
          Ready to start?
        </h2>

        <p className="text-zinc-500 mb-10">
          30-day free trial. No credit card required. Cancel anytime.
        </p>

        {/* Form */}
        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email"
              placeholder="you@university.edu"
              className="flex-1 px-4 py-3.5 bg-white/5 border border-white/10 text-white placeholder-zinc-600 text-sm font-mono focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button 
              type="submit"
              className="px-6 py-3.5 bg-cyan-500 text-black text-sm font-medium hover:bg-cyan-400 transition-colors whitespace-nowrap"
            >
              Get started
            </button>
          </div>

          <p className="text-zinc-700 text-xs mt-4 font-mono">
            By signing up you agree to our terms and privacy policy.
          </p>
        </div>

        {/* Trust */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/10">
          {[
            { label: 'SOC 2' },
            { label: '99.9% uptime' },
            { label: '24/7 support' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-cyan-500 text-xs">✓</span>
              <span className="text-zinc-600 text-xs font-mono">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA4;
