import React from 'react';

const Testimonials5 = () => {
  const testimonials = [
    {
      quote: "CampusBook is the kind of software that makes you wonder why everything isn't this simple. Clean, fast, and it just works.",
      author: "Dr. Michael Chen",
      role: "CTO",
      org: "Stanford University",
      avatar: "MC",
    },
    {
      quote: "We eliminated scheduling conflicts completely. Not reduced—eliminated. That's the kind of result that matters.",
      author: "Sarah Williams",
      role: "Facilities Director",
      org: "MIT",
      avatar: "SW",
    },
    {
      quote: "The interface is so intuitive that we didn't need any training. Users just figured it out. That's rare.",
      author: "Prof. David Park",
      role: "Dean of Engineering",
      org: "Berkeley",
      avatar: "DP",
    },
  ];

  return (
    <section id="testimonials" className="py-24 border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Label */}
        <div className="mb-8">
          <span className="font-mono text-xs text-slate-400">// testimonials</span>
        </div>

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight mb-4">
            What users say
          </h2>
          <p className="text-slate-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Trusted by 150+ institutions worldwide.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <div 
              key={i}
              className="p-6 border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center font-mono text-xs">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900">{testimonial.author}</div>
                  <div className="text-xs text-slate-400 font-mono">{testimonial.role}</div>
                </div>
              </div>
              
              <blockquote className="text-sm text-slate-600 leading-relaxed mb-4" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                "{testimonial.quote}"
              </blockquote>
              
              <div className="text-xs text-slate-400 font-mono">
                @ {testimonial.org}
              </div>
            </div>
          ))}
        </div>

        {/* Logo Strip */}
        <div className="mt-16 pt-12 border-t border-slate-100">
          <div className="text-center mb-8">
            <span className="font-mono text-xs text-slate-400">// trusted by</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 text-slate-300">
            {['Stanford', 'MIT', 'Berkeley', 'Harvard', 'Yale', 'Princeton'].map((uni, i) => (
              <span 
                key={i}
                className="text-xl font-semibold hover:text-slate-500 transition-colors cursor-default"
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

export default Testimonials5;
