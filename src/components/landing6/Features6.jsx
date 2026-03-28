import React from 'react';

const Features6 = () => {
  const features = [
    {
      number: 'I.',
      title: 'INSTANT RESERVATIONS',
      description: 'Select space. Choose time. Confirm. The entire booking process completes in under three seconds.',
    },
    {
      number: 'II.',
      title: 'CONFLICT PREVENTION',
      description: 'Our patented algorithm makes double-bookings mathematically impossible. Not reduced—eliminated.',
    },
    {
      number: 'III.',
      title: 'LIVE SYNCHRONIZATION',
      description: 'Changes propagate across all devices instantaneously. Every user sees the same current state.',
    },
    {
      number: 'IV.',
      title: 'UNIVERSAL ACCESS',
      description: 'Full functionality on desktop, tablet, and mobile. No compromises. No limitations.',
    },
    {
      number: 'V.',
      title: 'INTELLIGENT ALERTS',
      description: 'Customizable notifications via email, SMS, or push. Never miss an important booking.',
    },
    {
      number: 'VI.',
      title: 'COMPREHENSIVE ANALYTICS',
      description: 'Understand usage patterns. Identify inefficiencies. Make data-driven resource decisions.',
    },
  ];

  return (
    <section id="features" className="bg-[#f5f5f0] py-16 border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.5em] text-black/50">COMPREHENSIVE GUIDE</span>
          <h2 
            className="text-4xl md:text-5xl font-black mt-2"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            FEATURE CATALOGUE
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mt-4" />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-2 border-black">
          {features.map((feature, i) => (
            <div 
              key={i}
              className="p-8 border-b md:border-r border-black last:border-b-0 md:last:border-r-0 md:[&:nth-child(2)]:border-r-0 lg:[&:nth-child(2)]:border-r lg:[&:nth-child(3)]:border-r-0 md:[&:nth-child(n+5)]:border-b-0 lg:[&:nth-child(n+4)]:border-b-0 hover:bg-white transition-colors"
            >
              <div className="flex items-start gap-4">
                <span 
                  className="text-3xl font-black text-black/20"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {feature.number}
                </span>
                <div>
                  <h3 
                    className="text-xl font-black mb-2"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-8 bg-black text-[#FFFEF8] text-center">
          <h3 
            className="text-2xl md:text-3xl font-black mb-3"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            COMPLETE FEATURE DOCUMENTATION AVAILABLE
          </h3>
          <p className="mb-6 text-white/70" style={{ fontFamily: "Georgia, serif" }}>
            Our system includes 40+ features. Request the full technical specification.
          </p>
          <a 
            href="#cta"
            className="inline-block px-8 py-3 bg-[#FFFEF8] text-black font-bold text-sm tracking-widest hover:bg-white transition-colors"
          >
            REQUEST ACCESS →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features6;
