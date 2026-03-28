import React from 'react';

const Testimonials7 = () => {
  const testimonials = [
    {
      quote: "We eliminated all scheduling conflicts within the first week.",
      author: "Sarah Chen",
      role: "Director of Operations",
      org: "Stanford",
    },
    {
      quote: "The simplest software rollout in my career. Zero training needed.",
      author: "James Martinez",
      role: "IT Administrator",
      org: "MIT",
    },
    {
      quote: "Our staff went from dreading scheduling to not thinking about it.",
      author: "Emily Park",
      role: "Facilities Manager",
      org: "Berkeley",
    },
  ];

  return (
    <section id="proof" className="py-24 bg-black/[0.02]">
      <div className="max-w-4xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs text-violet-600 font-medium tracking-wide">Proof</span>
          <h2 className="text-3xl md:text-4xl font-medium text-black leading-tight tracking-tight mt-4">
            Trusted worldwide
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-black/5">
              <blockquote className="text-black/70 text-sm leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div>
                <div className="font-medium text-black text-sm">{t.author}</div>
                <div className="text-xs text-black/40 mt-0.5">{t.role}</div>
                <div className="text-xs text-violet-600 mt-1">{t.org}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos */}
        <div className="mt-16 pt-12 border-t border-black/5">
          <div className="flex flex-wrap justify-center gap-10 items-center">
            {['MIT', 'Stanford', 'Berkeley', 'Yale', 'Harvard'].map((uni) => (
              <span key={uni} className="text-black/20 font-medium hover:text-black/40 transition-colors text-sm">
                {uni}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials7;
