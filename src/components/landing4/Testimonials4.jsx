import React from 'react';

const Testimonials4 = () => {
  const testimonials = [
    {
      quote: "We eliminated 100% of our scheduling conflicts. Not 'reduced'—eliminated.",
      author: "James Chen",
      role: "Facilities Director",
      org: "Stanford",
    },
    {
      quote: "The simplest software rollout in my 15 years of campus IT.",
      author: "Dr. Maria Santos",
      role: "IT Administrator",
      org: "MIT",
    },
    {
      quote: "Our staff went from dreading scheduling to not even thinking about it.",
      author: "Robert Park",
      role: "Operations Lead",
      org: "Berkeley",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/5 mb-8 font-mono text-xs">
            <span className="text-cyan-500">/*</span>
            <span className="text-zinc-500">testimonials</span>
            <span className="text-cyan-500">*/</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white leading-[1.15] tracking-tight">
            Trusted by teams
            <span className="block text-zinc-600">who value their time</span>
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-px bg-white/10">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="bg-[#0a0a0a] p-8"
            >
              <blockquote className="text-zinc-300 leading-relaxed mb-8 text-sm">
                "{t.quote}"
              </blockquote>
              <div className="border-t border-white/10 pt-6">
                <div className="text-white text-sm font-medium">{t.author}</div>
                <div className="text-zinc-600 text-xs mt-1">{t.role}</div>
                <div className="text-cyan-500 text-xs font-mono mt-1">{t.org}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="text-center text-xs text-zinc-700 font-mono mb-8">
            // trusted by 150+ institutions including
          </div>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {['MIT', 'Stanford', 'Berkeley', 'Yale', 'Harvard'].map((uni) => (
              <span 
                key={uni} 
                className="text-zinc-700 hover:text-zinc-500 transition-colors font-medium"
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

export default Testimonials4;
