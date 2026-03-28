import React from 'react';

const CTA5 = () => {
  return (
    <section id="cta" className="py-24 bg-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-2xl">
          {/* Label */}
          <div className="mb-8">
            <span className="font-mono text-xs text-slate-500">// get started</span>
          </div>
          
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight mb-6">
            Ready to fix your scheduling?
          </h2>
          
          {/* Description */}
          <p className="text-lg text-slate-400 mb-10 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Start your 30-day free trial. No credit card required. Setup takes less than an hour.
          </p>
          
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <a 
              href="#"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-900 text-sm font-medium hover:bg-slate-100 transition-colors"
            >
              Start free trial
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-600 text-white text-sm font-medium hover:border-slate-500 transition-colors"
            >
              Book a demo
            </a>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap gap-6 text-xs text-slate-500 font-mono">
            {[
              '✓ 30-day trial',
              '✓ No credit card',
              '✓ Cancel anytime',
              '✓ Setup < 1 hour',
            ].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
        
        {/* Code snippet */}
        <div className="mt-16 p-6 bg-slate-800 border border-slate-700 font-mono text-sm max-w-lg">
          <div className="text-slate-500 mb-2">$ install campusbook</div>
          <div className="text-emerald-400">✓ Dependencies installed</div>
          <div className="text-emerald-400">✓ Database configured</div>
          <div className="text-emerald-400">✓ Ready to launch</div>
          <div className="text-white mt-2">→ Open app.campusbook.io</div>
        </div>
      </div>
    </section>
  );
};

export default CTA5;
