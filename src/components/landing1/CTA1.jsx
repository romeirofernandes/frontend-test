import React from 'react';

const CTA1 = () => {
  return (
    <section id="cta" className="py-24 bg-[#FFD600] relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 30px,
            rgba(0,0,0,0.03) 30px,
            rgba(0,0,0,0.03) 60px
          )`
        }}
      />
      
      {/* Large Background Text */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] md:text-[400px] font-black text-[#1a1a1a]/5 select-none whitespace-nowrap"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        GO
      </div>
      
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center relative">
        <div className="inline-block bg-[#1a1a1a] text-[#FFD600] px-4 py-2 text-xs font-black tracking-widest mb-8">
          ⚡ LIMITED TIME OFFER
        </div>
        
        <h2 
          className="text-5xl md:text-7xl lg:text-8xl font-black text-[#1a1a1a] leading-[0.9] mb-6"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          READY TO END THE CHAOS?
        </h2>
        
        <p className="text-[#1a1a1a]/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Start your free 30-day trial today. No credit card required. 
          Full access to every feature. Cancel anytime.
        </p>
        
        {/* Form */}
        <div className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email"
              placeholder="YOUR WORK EMAIL"
              className="flex-1 px-6 py-5 bg-[#1a1a1a] text-white placeholder-[#666] font-bold text-sm tracking-wider border-4 border-[#1a1a1a] focus:outline-none focus:border-white"
            />
            <button 
              type="submit"
              className="px-8 py-5 bg-[#1a1a1a] text-[#FFD600] font-black text-sm tracking-widest hover:bg-black transition-colors whitespace-nowrap"
            >
              START FREE →
            </button>
          </div>
          
          <p className="text-[#1a1a1a]/50 text-xs mt-4 font-medium">
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
        
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t-2 border-[#1a1a1a]/10">
          {[
            { icon: '🔒', text: 'SOC 2 COMPLIANT' },
            { icon: '🌐', text: '99.9% UPTIME' },
            { icon: '📞', text: '24/7 SUPPORT' },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-xl">{badge.icon}</span>
              <span className="text-xs font-black tracking-widest text-[#1a1a1a]/70">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA1;
