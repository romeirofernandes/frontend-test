import React from 'react';

const Hero2 = () => {
  return (
    <section className="min-h-screen border-b-4 border-black relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 50px, black 50px, black 52px),
                           repeating-linear-gradient(90deg, transparent, transparent 50px, black 50px, black 52px)`
        }}
      />
      
      <div className="max-w-[1800px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 relative">
            {/* Large Number Decoration */}
            <div 
              className="absolute -left-4 md:-left-16 top-0 text-[200px] md:text-[400px] font-black leading-none text-black/5 select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              01
            </div>
            
            <div className="relative">
              {/* Tag */}
              <div className="inline-block border-4 border-black px-4 py-2 mb-8">
                <span className="text-xs font-bold tracking-[0.3em]">RESOURCE MANAGEMENT // 2026</span>
              </div>
              
              {/* Headline */}
              <h1 
                className="text-6xl md:text-8xl lg:text-[140px] font-black leading-[0.85] tracking-tighter mb-8"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                STOP THE
                <span className="block text-[#ff3333]">BOOKING</span>
                MADNESS
              </h1>
              
              {/* Description */}
              <div className="max-w-xl border-l-4 border-black pl-6 py-4">
                <p className="text-lg md:text-xl font-medium leading-relaxed">
                  Double-bookings. Lost requests. Endless emails. Your campus resources deserve better. 
                  We built the system that actually works.
                </p>
              </div>
              
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <a 
                  href="#cta"
                  className="group inline-flex items-center justify-center gap-4 px-10 py-6 bg-black text-[#f5f5f0] font-bold text-lg tracking-widest hover:bg-[#ff3333] transition-colors"
                >
                  START FREE TRIAL
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </a>
                <a 
                  href="#features"
                  className="inline-flex items-center justify-center px-10 py-6 border-4 border-black font-bold text-lg tracking-widest hover:bg-black hover:text-[#f5f5f0] transition-colors"
                >
                  HOW IT WORKS
                </a>
              </div>
            </div>
          </div>
          
          {/* Side Panel */}
          <div className="lg:col-span-4 space-y-4">
            {/* Stats Cards */}
            {[
              { number: '150+', label: 'INSTITUTIONS', sublabel: 'Worldwide' },
              { number: '50K', label: 'DAILY BOOKINGS', sublabel: 'And counting' },
              { number: '0', label: 'DOUBLE BOOKINGS', sublabel: 'Ever' },
            ].map((stat, i) => (
              <div 
                key={i}
                className="border-4 border-black p-6 hover:bg-black hover:text-[#f5f5f0] transition-colors group"
              >
                <div 
                  className="text-5xl md:text-6xl font-black mb-2"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm font-bold tracking-widest">{stat.label}</div>
                <div className="text-xs text-gray-500 group-hover:text-gray-400">{stat.sublabel}</div>
              </div>
            ))}
            
            {/* Social Proof Strip */}
            <div className="border-4 border-black bg-black text-[#f5f5f0] p-6">
              <div className="text-xs font-bold tracking-widest mb-3">TRUSTED BY</div>
              <div className="flex flex-wrap gap-4">
                {['MIT', 'Stanford', 'Berkeley', 'Yale'].map((uni) => (
                  <span key={uni} className="text-lg font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                    {uni}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Ticker */}
      <div className="border-t-4 border-black bg-black text-[#f5f5f0] py-4 overflow-hidden">
        <div className="animate-[scroll_20s_linear_infinite] whitespace-nowrap">
          {Array(3).fill('REAL-TIME AVAILABILITY • CONFLICT PREVENTION • ROLE-BASED ACCESS • ADMIN APPROVALS • ANALYTICS • NOTIFICATIONS • ').map((text, i) => (
            <span key={i} className="text-sm font-bold tracking-widest mx-4">{text}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero2;
