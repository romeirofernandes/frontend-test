import React from 'react';

const CTA6 = () => {
  return (
    <section id="cta" className="bg-[#1a1a1a] text-[#FFFEF8] py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        {/* Masthead Style */}
        <div className="border-4 border-[#FFFEF8] p-8 md:p-12">
          <span className="text-xs tracking-[0.5em] text-white/50">EXCLUSIVE OFFER</span>
          
          <h2 
            className="text-4xl md:text-6xl font-black mt-4 mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            BECOME A SUBSCRIBER
          </h2>
          
          <p 
            className="text-lg text-white/70 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Join 150+ institutions already using CampusBook. Start your free 30-day trial 
            with full access to every feature. No credit card required.
          </p>

          {/* Form */}
          <div className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email"
                placeholder="YOUR INSTITUTIONAL EMAIL"
                className="flex-1 px-6 py-4 bg-transparent border-2 border-[#FFFEF8] text-white placeholder-white/40 text-sm tracking-wider focus:outline-none focus:bg-white/5"
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-[#FFFEF8] text-[#1a1a1a] font-bold text-sm tracking-widest hover:bg-white transition-colors whitespace-nowrap"
              >
                SUBSCRIBE →
              </button>
            </div>
            
            <p className="text-white/40 text-xs mt-4" style={{ fontFamily: "Georgia, serif" }}>
              By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 mt-10 pt-8 border-t border-white/20">
            {[
              { label: 'SOC 2 CERTIFIED' },
              { label: '99.9% UPTIME' },
              { label: '24/7 SUPPORT' },
              { label: 'GDPR COMPLIANT' },
            ].map((item, i) => (
              <span key={i} className="text-xs tracking-widest text-white/50">
                ✦ {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA6;
