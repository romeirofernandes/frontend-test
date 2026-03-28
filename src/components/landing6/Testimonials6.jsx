import React from 'react';

const Testimonials6 = () => {
  const testimonials = [
    {
      quote: "We eliminated every single scheduling conflict. The improvement was instant and permanent.",
      author: "Dr. James Chen",
      title: "Facilities Director",
      org: "Stanford University",
    },
    {
      quote: "Our staff adopted it without training. Zero learning curve. That's never happened before.",
      author: "Maria Santos",
      title: "Operations Manager",
      org: "MIT",
    },
    {
      quote: "Two days from purchase to full deployment. Our previous system took six months.",
      author: "Robert Park",
      title: "IT Administrator",
      org: "UC Berkeley",
    },
  ];

  return (
    <section id="testimonials" className="bg-[#FFFEF8] py-16 border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.5em] text-black/50">LETTERS TO THE EDITOR</span>
          <h2 
            className="text-4xl md:text-5xl font-black mt-2"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            VOICES FROM THE FIELD
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mt-4" />
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="border-2 border-black p-6 hover:bg-[#f5f5f0] transition-colors">
              <div className="text-6xl text-black/10 leading-none mb-4" style={{ fontFamily: "Georgia, serif" }}>
                "
              </div>
              <blockquote 
                className="text-lg leading-relaxed mb-6 -mt-8"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {t.quote}
              </blockquote>
              <div className="border-t border-black/20 pt-4">
                <div className="font-bold">{t.author}</div>
                <div className="text-sm text-black/60">{t.title}</div>
                <div className="text-xs tracking-widest text-black/40 mt-1">{t.org}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Strip */}
        <div className="mt-12 pt-8 border-t-2 border-black">
          <div className="text-center text-xs tracking-[0.3em] text-black/50 mb-6">
            ALSO TRUSTED BY THESE LEADING INSTITUTIONS
          </div>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {['YALE', 'HARVARD', 'PRINCETON', 'COLUMBIA', 'CHICAGO'].map((uni) => (
              <span 
                key={uni} 
                className="text-2xl font-black text-black/20 hover:text-black transition-colors"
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

export default Testimonials6;
