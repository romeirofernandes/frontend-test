import React from 'react';

const Testimonials2 = () => {
  const testimonials = [
    {
      quote: "CampusBook didn't just solve our booking problems—it eliminated an entire category of administrative headaches. Our facilities team can finally focus on actual facility management.",
      author: "Dr. Patricia Chen",
      role: "VP of Operations",
      org: "Northwestern University",
      impact: "12 hrs/week saved"
    },
    {
      quote: "The real-time dashboard changed everything. No more 'is this room available?' calls. No more walking across campus to find a locked door. It just works.",
      author: "Marcus Thompson",
      role: "IT Director",
      org: "Georgia Tech",
      impact: "Zero complaints"
    },
    {
      quote: "Students actually use it. That's the ultimate test. If a booking system is good enough for impatient undergrads, it's good enough for anyone.",
      author: "Prof. Amanda Rodriguez",
      role: "Student Affairs",
      org: "UCLA",
      impact: "95% adoption rate"
    },
  ];

  return (
    <section id="proof" className="border-b-4 border-black">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div className="border-b-4 border-black px-4 md:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span 
              className="text-6xl font-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              04
            </span>
            <div className="border-l-4 border-black pl-4">
              <h2 
                className="text-3xl md:text-4xl font-black tracking-tighter"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                PROOF IT WORKS
              </h2>
              <p className="text-sm font-bold tracking-widest">FROM REAL USERS</p>
            </div>
          </div>
        </div>
        
        {/* Testimonials */}
        <div className="grid lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div 
              key={i}
              className={`p-8 md:p-12 ${i < 2 ? 'border-b-4 lg:border-b-0 lg:border-r-4 border-black' : ''}`}
            >
              {/* Impact Badge */}
              <div className="inline-block bg-[#ff3333] text-white px-4 py-2 mb-8">
                <span className="text-sm font-black tracking-widest">{testimonial.impact.toUpperCase()}</span>
              </div>
              
              {/* Quote */}
              <blockquote className="mb-8">
                <span 
                  className="text-8xl font-black text-black/10 leading-none block mb-4"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  "
                </span>
                <p className="text-xl font-medium leading-relaxed -mt-16 pl-4">
                  {testimonial.quote}
                </p>
              </blockquote>
              
              {/* Author */}
              <div className="border-t-4 border-black pt-6">
                <div 
                  className="text-xl font-black tracking-tighter"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {testimonial.author}
                </div>
                <div className="text-sm font-bold tracking-wide text-gray-600">
                  {testimonial.role}
                </div>
                <div className="text-sm text-gray-500">
                  {testimonial.org}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Logo Strip */}
        <div className="border-t-4 border-black px-4 md:px-8 py-8">
          <div className="text-xs font-bold tracking-widest text-gray-500 mb-6">TRUSTED BY 150+ INSTITUTIONS INCLUDING</div>
          <div className="flex flex-wrap gap-8 items-center">
            {['Stanford', 'MIT', 'Berkeley', 'Harvard', 'Yale', 'Princeton', 'Caltech', 'Columbia'].map((uni) => (
              <span 
                key={uni}
                className="text-2xl md:text-3xl font-black text-gray-300 hover:text-black transition-colors"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {uni.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials2;
