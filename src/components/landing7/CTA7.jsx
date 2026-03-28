import React from 'react';

const CTA7 = () => {
  return (
    <section id="cta" className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-8 text-center">
        {/* Icon */}
        <div className="w-14 h-14 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <svg className="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-medium text-black leading-tight tracking-tight mb-4">
          Ready to start?
        </h2>

        <p className="text-black/50 mb-10">
          30 days free. No credit card required.
        </p>

        {/* Form */}
        <div className="max-w-sm mx-auto">
          <div className="flex flex-col gap-3">
            <input 
              type="email"
              placeholder="you@university.edu"
              className="px-4 py-3 bg-black/[0.03] border border-black/5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500/30 transition-all"
            />
            <button 
              type="submit"
              className="px-6 py-3 bg-black text-white text-sm font-medium rounded-lg hover:bg-black/80 transition-colors"
            >
              Start free trial
            </button>
          </div>

          <p className="text-black/30 text-xs mt-4">
            By signing up you agree to our terms.
          </p>
        </div>

        {/* Trust */}
        <div className="flex justify-center gap-6 mt-12">
          {['SOC 2', '99.9% uptime', '24/7 support'].map((item, i) => (
            <span key={i} className="text-xs text-black/30">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA7;
