import React from 'react';

const CTA3 = () => {
  return (
    <section id="cta" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6">
          Ready to simplify your
          <span className="block text-emerald-500">campus booking?</span>
        </h2>

        <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
          Join 150+ institutions already using CampusBook to manage their spaces 
          more efficiently. Start your free trial today.
        </p>

        {/* Form */}
        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email"
              placeholder="Enter your work email"
              className="flex-1 px-5 py-4 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <button 
              type="submit"
              className="px-7 py-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap"
            >
              Start free trial
            </button>
          </div>

          <p className="text-gray-400 text-xs mt-4">
            No credit card required • 30-day free trial • Cancel anytime
          </p>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-gray-100">
          {[
            { icon: '🔒', text: 'SOC 2 Compliant' },
            { icon: '🌐', text: '99.9% Uptime' },
            { icon: '💬', text: '24/7 Support' },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-lg">{badge.icon}</span>
              <span className="text-sm text-gray-500">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA3;
