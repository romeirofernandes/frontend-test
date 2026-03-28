import React from 'react';

const Hero1 = () => {
  return (
    <section className="min-h-screen bg-[#1a1a1a] relative overflow-hidden">
      {/* Hazard Stripe Pattern */}
      <div 
        className="absolute top-0 left-0 right-0 h-4"
        style={{
          background: `repeating-linear-gradient(
            -45deg,
            #FFD600,
            #FFD600 10px,
            #1a1a1a 10px,
            #1a1a1a 20px
          )`
        }}
      />
      
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#FFD600 1px, transparent 1px), linear-gradient(90deg, #FFD600 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />
      
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-20 md:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            {/* Warning Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD600] text-[#1a1a1a] mb-8">
              <span className="text-lg">⚠</span>
              <span className="text-xs font-black tracking-widest">ATTENTION: BOOKING CHAOS AHEAD</span>
            </div>
            
            {/* Headline */}
            <h1 
              className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="text-white">YOUR CAMPUS</span>
              <span className="block text-[#FFD600]">RUNS ON</span>
              <span className="block text-white">CHAOS?</span>
            </h1>
            
            {/* Description */}
            <p className="text-lg text-[#888] max-w-lg mb-10 leading-relaxed border-l-4 border-[#FFD600] pl-6">
              We've seen what happens when resource booking breaks down. Angry emails. Double bookings. 
              Lost productivity. There's a better way, and it starts here.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#cta"
                className="group inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#FFD600] text-[#1a1a1a] font-black text-sm tracking-widest hover:bg-white transition-colors"
              >
                FIX IT NOW
                <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a 
                href="#features"
                className="inline-flex items-center justify-center px-8 py-5 border-2 border-[#444] text-[#888] font-bold text-sm tracking-widest hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
              >
                SEE HOW
              </a>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: '150+', label: 'INSTITUTIONS', icon: '🏛' },
              { number: '50K', label: 'DAILY BOOKINGS', icon: '📅' },
              { number: '99.9%', label: 'UPTIME', icon: '⚡' },
              { number: '0', label: 'CONFLICTS', icon: '✓' },
            ].map((stat, i) => (
              <div 
                key={i}
                className="bg-[#222] border-2 border-[#333] p-6 hover:border-[#FFD600] transition-colors group"
              >
                <span className="text-2xl mb-3 block">{stat.icon}</span>
                <div 
                  className="text-4xl md:text-5xl font-black text-white group-hover:text-[#FFD600] transition-colors"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.number}
                </div>
                <div className="text-[10px] font-bold tracking-widest text-[#666] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Trusted By */}
        <div className="mt-20 pt-12 border-t border-[#333]">
          <div className="text-xs font-bold tracking-[0.3em] text-[#555] mb-6">TRUSTED BY TOP INSTITUTIONS</div>
          <div className="flex flex-wrap gap-8 items-center">
            {['MIT', 'STANFORD', 'BERKELEY', 'YALE', 'HARVARD'].map((uni) => (
              <span 
                key={uni} 
                className="text-2xl font-black text-[#444] hover:text-[#FFD600] transition-colors cursor-default"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {uni}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Bottom Hazard Stripe */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-4"
        style={{
          background: `repeating-linear-gradient(
            -45deg,
            #FFD600,
            #FFD600 10px,
            #1a1a1a 10px,
            #1a1a1a 20px
          )`
        }}
      />
    </section>
  );
};

export default Hero1;
