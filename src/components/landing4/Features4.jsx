import React from 'react';

const Features4 = () => {
  const features = [
    {
      code: '01',
      title: 'instant_booking',
      description: 'Select a space, pick a time, confirm. Done in under 3 seconds.',
    },
    {
      code: '02',
      title: 'conflict_prevention',
      description: 'Our algorithm makes double-bookings mathematically impossible.',
    },
    {
      code: '03',
      title: 'real_time_sync',
      description: 'Changes propagate instantly. Every device stays in perfect sync.',
    },
    {
      code: '04',
      title: 'mobile_native',
      description: 'Full functionality on any device. No compromises, no limitations.',
    },
    {
      code: '05',
      title: 'smart_alerts',
      description: 'Configurable notifications via email, SMS, or push. Never miss a booking.',
    },
    {
      code: '06',
      title: 'analytics_api',
      description: 'Understand usage patterns. Export data. Build custom integrations.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/5 mb-8 font-mono text-xs">
            <span className="text-cyan-500">#</span>
            <span className="text-zinc-500">features</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-[1.15] tracking-tight mb-4">
            Powerful simplicity
          </h2>
          <p className="text-zinc-500">
            Every feature designed with one goal: get out of your way.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {features.map((feature, i) => (
            <div 
              key={i}
              className="bg-[#0f0f0f] p-8 hover:bg-[#141414] transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-cyan-500/50 font-mono text-xs">{feature.code}</span>
                <span className="text-white font-mono text-sm">{feature.title}</span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 border border-white/10 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-white font-medium mb-1">Ready to see it in action?</div>
            <div className="text-zinc-600 text-sm">Full access for 30 days. No credit card required.</div>
          </div>
          <a 
            href="#cta"
            className="px-6 py-3 bg-cyan-500 text-black text-sm font-medium hover:bg-cyan-400 transition-colors whitespace-nowrap"
          >
            Start free trial →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features4;
