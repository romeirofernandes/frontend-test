import React from 'react';

const Features1 = () => {
  const features = [
    {
      number: '01',
      title: 'INSTANT BOOKING',
      description: 'Find a space, click once, done. No forms, no approvals, no waiting.',
      highlight: '< 3 SEC',
    },
    {
      number: '02',
      title: 'SMART CONFLICTS',
      description: 'Our algorithm prevents double-bookings before they happen. Always.',
      highlight: '0 ERRORS',
    },
    {
      number: '03',
      title: 'LIVE DASHBOARD',
      description: 'See every room, every booking, every change in real-time.',
      highlight: 'REAL-TIME',
    },
    {
      number: '04',
      title: 'MOBILE READY',
      description: 'Book from your phone, tablet, or any device. Works everywhere.',
      highlight: 'ANY DEVICE',
    },
    {
      number: '05',
      title: 'AUTO REMINDERS',
      description: 'Never miss a booking. Get notified via email, SMS, or push.',
      highlight: 'SMART',
    },
    {
      number: '06',
      title: 'ANALYTICS',
      description: 'Know which spaces are hot, which are not. Data-driven decisions.',
      highlight: 'INSIGHTS',
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#1a1a1a] relative">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-block bg-[#FFD600] text-[#1a1a1a] px-3 py-1 text-xs font-black tracking-widest mb-6">
            FEATURES
          </div>
          <h2 
            className="text-5xl md:text-6xl font-black text-white leading-[0.95] mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            EVERYTHING YOU NEED.
            <span className="text-[#FFD600]"> NOTHING YOU DON'T.</span>
          </h2>
          <p className="text-[#888] text-lg">
            We stripped out the bloat and kept what actually matters. Here's what you get.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div 
              key={i}
              className="group bg-[#222] border-2 border-[#333] p-8 hover:border-[#FFD600] transition-all duration-300"
            >
              {/* Number & Highlight */}
              <div className="flex items-start justify-between mb-6">
                <span 
                  className="text-6xl font-black text-[#333] group-hover:text-[#FFD600]/20 transition-colors"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {feature.number}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-[#FFD600] bg-[#FFD600]/10 px-2 py-1">
                  {feature.highlight}
                </span>
              </div>
              
              {/* Content */}
              <h3 
                className="text-2xl font-black text-white mb-3 group-hover:text-[#FFD600] transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {feature.title}
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* Bottom Banner */}
        <div 
          className="mt-16 p-8 bg-[#FFD600] text-[#1a1a1a]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 20px,
              rgba(0,0,0,0.05) 20px,
              rgba(0,0,0,0.05) 40px
            )`
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 
                className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                WANT THE FULL FEATURE LIST?
              </h3>
              <p className="text-[#1a1a1a]/70 font-medium">We have 40+ features. This is just the highlight reel.</p>
            </div>
            <a 
              href="#cta"
              className="px-8 py-4 bg-[#1a1a1a] text-[#FFD600] font-black text-sm tracking-widest hover:bg-black transition-colors whitespace-nowrap"
            >
              SEE ALL FEATURES →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features1;
