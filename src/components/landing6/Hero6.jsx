import React from 'react';

const Hero6 = () => {
  return (
    <section className="bg-[#FFFEF8] py-12 md:py-16 border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breaking News Banner */}
        <div className="bg-black text-[#FFFEF8] px-4 py-2 mb-8 inline-block">
          <span className="text-xs tracking-[0.3em] font-bold">BREAKING NEWS</span>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Main Story */}
          <div className="lg:col-span-8">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              CAMPUS BOOKING CHAOS
              <span className="block text-[#ff3333]">FINALLY SOLVED</span>
            </h1>
            
            <div className="border-t-2 border-b-2 border-black py-4 mb-6">
              <p className="text-lg md:text-xl leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
                After years of frustration, a revolutionary system emerges to eliminate double-bookings, 
                streamline resource management, and restore sanity to campus operations worldwide.
              </p>
            </div>

            {/* Byline */}
            <div className="flex items-center gap-4 mb-8 text-sm">
              <span className="font-bold">By THE EDITORIAL BOARD</span>
              <span className="text-black/50">|</span>
              <span className="text-black/50">5 min read</span>
              <span className="text-black/50">|</span>
              <span className="text-black/50">February 11, 2026</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#cta"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-black text-[#FFFEF8] font-bold text-sm tracking-widest hover:bg-[#333] transition-colors"
              >
                READ FULL STORY
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a 
                href="#features"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-black text-sm font-bold tracking-widest hover:bg-black hover:text-[#FFFEF8] transition-colors"
              >
                VIEW EVIDENCE
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 border-l-0 lg:border-l-2 border-black lg:pl-8">
            <h3 
              className="text-xl font-black tracking-wider mb-4 pb-2 border-b-2 border-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              BY THE NUMBERS
            </h3>
            
            {[
              { number: '150+', label: 'Institutions Transformed' },
              { number: '2.1M', label: 'Bookings This Year' },
              { number: '0', label: 'Conflicts Reported' },
              { number: '99.9%', label: 'System Reliability' },
            ].map((stat, i) => (
              <div key={i} className="py-4 border-b border-black/20">
                <div 
                  className="text-4xl font-black"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.number}
                </div>
                <div className="text-sm text-black/60" style={{ fontFamily: "Georgia, serif" }}>
                  {stat.label}
                </div>
              </div>
            ))}

            {/* Quote Box */}
            <div className="mt-6 p-4 border-2 border-black">
              <blockquote 
                className="text-lg italic leading-relaxed mb-3"
                style={{ fontFamily: "Georgia, serif" }}
              >
                "This changes everything."
              </blockquote>
              <cite className="text-xs tracking-widest not-italic">— MIT FACILITIES DIRECTOR</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero6;
