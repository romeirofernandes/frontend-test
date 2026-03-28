import React from 'react';

const Hero7 = () => {
  return (
    <section className="min-h-screen bg-white flex items-center pt-20">
      <div className="max-w-4xl mx-auto px-8 py-24">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-50 rounded-full mb-12">
            <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
            <span className="text-violet-700 text-xs font-medium">150+ institutions trust us</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium text-black leading-[1.1] tracking-tight mb-6">
            Campus booking,
            <span className="block text-black/30">simplified.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base text-black/50 max-w-md mx-auto mb-12 leading-relaxed">
            A better way to manage spaces. Real-time availability, 
            zero conflicts, beautiful simplicity.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-20">
            <a 
              href="#cta"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium rounded-md hover:bg-black/80 transition-colors"
            >
              Start free trial
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#features"
              className="inline-flex items-center justify-center px-6 py-3 border border-black/10 text-black/60 text-sm font-medium rounded-md hover:border-black/20 hover:text-black transition-colors"
            >
              Learn more
            </a>
          </div>

          {/* Visual */}
          <div className="relative max-w-2xl mx-auto">
            <div className="bg-black/[0.02] rounded-2xl p-8 border border-black/5">
              {/* Mini Calendar */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs text-black/40">Feb 2026</span>
                <span className="text-xs text-violet-600 font-medium">Conference Room A</span>
              </div>
              
              <div className="space-y-2">
                {[
                  { time: '09:00', available: true },
                  { time: '10:00', available: false, label: 'Team Meeting' },
                  { time: '11:00', available: true },
                  { time: '12:00', available: true },
                  { time: '13:00', available: false, label: 'Project Review' },
                ].map((slot, i) => (
                  <div 
                    key={i}
                    className={`flex items-center gap-6 p-3 rounded-lg ${
                      slot.available 
                        ? 'hover:bg-violet-50 cursor-pointer transition-colors' 
                        : 'bg-black/[0.02]'
                    }`}
                  >
                    <span className="text-xs text-black/30 w-10">{slot.time}</span>
                    {slot.available ? (
                      <span className="text-xs text-black/20">Available</span>
                    ) : (
                      <span className="text-xs text-black/60">{slot.label}</span>
                    )}
                    {!slot.available && (
                      <span className="ml-auto w-2 h-2 bg-violet-200 rounded-full" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Success */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white shadow-xl rounded-xl p-4 border border-black/5 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-xs">
                  <div className="font-medium text-black">Booked</div>
                  <div className="text-black/40">2:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-12 mt-16 pt-12 border-t border-black/5">
            {[
              { value: '50k+', label: 'monthly bookings' },
              { value: '99.9%', label: 'uptime' },
              { value: '< 3s', label: 'to book' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-xl font-medium text-black">{stat.value}</div>
                <div className="text-[11px] text-black/30 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero7;
