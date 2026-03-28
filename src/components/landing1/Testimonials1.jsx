import React from 'react';

const Testimonials1 = () => {
  const testimonials = [
    {
      quote: "We went from 50+ scheduling conflicts per month to zero. Not 'almost zero' — actual zero.",
      author: "JAMES CHEN",
      role: "Facilities Director",
      org: "Stanford University",
      metric: "100%",
      metricLabel: "CONFLICT REDUCTION"
    },
    {
      quote: "The old system was a nightmare. CampusBook made it so simple even our most tech-averse staff love it.",
      author: "MARIA SANTOS",
      role: "Operations Manager",
      org: "MIT",
      metric: "4HRS",
      metricLabel: "SAVED DAILY"
    },
    {
      quote: "Implementation took 2 days. Two days! Our last software rollout took 6 months.",
      author: "DR. ROBERT PARK",
      role: "IT Administrator",
      org: "Berkeley",
      metric: "2 DAYS",
      metricLabel: "TO DEPLOY"
    },
  ];

  return (
    <section id="proof" className="py-24 bg-[#111] relative overflow-hidden">
      {/* Large Background Text */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-black text-[#1a1a1a] select-none whitespace-nowrap"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        PROOF
      </div>
      
      <div className="max-w-[1600px] mx-auto px-4 md:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#FFD600] text-[#1a1a1a] px-3 py-1 text-xs font-black tracking-widest mb-6">
            TESTIMONIALS
          </div>
          <h2 
            className="text-5xl md:text-6xl font-black text-white leading-[0.95]"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            DON'T TAKE OUR WORD FOR IT.
            <span className="text-[#FFD600] block">TAKE THEIRS.</span>
          </h2>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="bg-[#1a1a1a] border-2 border-[#333] p-8 hover:border-[#FFD600] transition-colors group"
            >
              {/* Metric */}
              <div className="bg-[#FFD600] text-[#1a1a1a] inline-block px-4 py-2 mb-6">
                <span 
                  className="text-3xl font-black block"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {t.metric}
                </span>
                <span className="text-[8px] font-bold tracking-widest">{t.metricLabel}</span>
              </div>
              
              {/* Quote */}
              <blockquote className="text-white text-lg leading-relaxed mb-8">
                "{t.quote}"
              </blockquote>
              
              {/* Author */}
              <div className="border-t border-[#333] pt-6">
                <div 
                  className="text-[#FFD600] font-black tracking-wider"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {t.author}
                </div>
                <div className="text-[#666] text-sm">{t.role}</div>
                <div className="text-[#888] text-sm font-bold">{t.org}</div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Logo Strip */}
        <div className="mt-16 pt-12 border-t border-[#333]">
          <div className="text-center text-xs font-bold tracking-[0.3em] text-[#555] mb-8">
            TRUSTED BY 150+ INSTITUTIONS INCLUDING
          </div>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {['MIT', 'STANFORD', 'BERKELEY', 'YALE', 'HARVARD', 'PRINCETON'].map((uni) => (
              <span 
                key={uni} 
                className="text-3xl font-black text-[#333] hover:text-[#FFD600] transition-colors cursor-default"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {uni}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials1;
