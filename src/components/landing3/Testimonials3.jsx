import React from 'react';

const Testimonials3 = () => {
  const testimonials = [
    {
      quote: "CampusBook eliminated our scheduling nightmare. We went from hours of coordination to seconds.",
      author: "Sarah Chen",
      role: "Director of Operations",
      org: "Stanford University",
      avatar: "SC",
    },
    {
      quote: "The simplicity is what sold us. Our staff adopted it immediately without any training.",
      author: "Michael Torres",
      role: "Facilities Manager",
      org: "MIT",
      avatar: "MT",
    },
    {
      quote: "We've processed over 50,000 bookings without a single conflict. That's remarkable.",
      author: "Emily Watson",
      role: "Campus Services Lead",
      org: "Berkeley",
      avatar: "EW",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-6">
            <span className="text-xs font-medium text-gray-600">Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight">
            Loved by campus teams
            <span className="block text-gray-400">everywhere</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 leading-relaxed mb-8">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-500">{t.avatar}</span>
                </div>
                <div>
                  <div className="font-medium text-gray-900">{t.author}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                  <div className="text-xs text-gray-400">{t.org}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '150+', label: 'Institutions' },
            { value: '2M+', label: 'Bookings' },
            { value: '99.9%', label: 'Uptime' },
            { value: '4.9/5', label: 'Rating' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-semibold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials3;
