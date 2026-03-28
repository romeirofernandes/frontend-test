import React from 'react';

const Features7 = () => {
  const features = [
    {
      title: 'Instant booking',
      description: 'Select, click, done. Under three seconds.',
    },
    {
      title: 'Zero conflicts',
      description: 'Double-bookings are mathematically impossible.',
    },
    {
      title: 'Real-time sync',
      description: 'Every device stays perfectly in sync.',
    },
    {
      title: 'Mobile ready',
      description: 'Full functionality on any device.',
    },
    {
      title: 'Smart alerts',
      description: 'Never miss a booking with timely notifications.',
    },
    {
      title: 'Analytics',
      description: 'Understand how spaces are being used.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs text-violet-600 font-medium tracking-wide">Features</span>
          <h2 className="text-3xl md:text-4xl font-medium text-black leading-tight tracking-tight mt-4">
            Simple by design
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="group">
              <div className="w-10 h-10 bg-black/[0.03] rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-100 transition-colors">
                <span className="text-black/30 group-hover:text-violet-600 text-xs font-medium transition-colors">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-medium text-black mb-2">{feature.title}</h3>
              <p className="text-sm text-black/40 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a 
            href="#cta"
            className="inline-flex items-center gap-2 text-sm text-violet-600 font-medium hover:text-violet-700 transition-colors"
          >
            See all features
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features7;
