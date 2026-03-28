import React from 'react';

const Hero3 = () => {
  return (
    <section className="min-h-screen bg-white flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full mb-8">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-700 text-xs font-medium">Trusted by 150+ institutions</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 leading-[1.1] tracking-tight mb-6">
              Simplify campus
              <span className="block text-gray-400">resource booking</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-gray-500 max-w-md mb-10 leading-relaxed">
              An elegantly simple way to manage spaces, prevent conflicts, and keep everyone 
              on the same page. Finally.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#cta"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
              >
                Start free trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a 
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Learn more
              </a>
            </div>

            {/* Stats Row */}
            <div className="flex gap-10 pt-8 border-t border-gray-100">
              {[
                { value: '50k+', label: 'Bookings/month' },
                { value: '99.9%', label: 'Uptime' },
                { value: '<3s', label: 'Avg. booking' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-semibold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            {/* Main Card */}
            <div className="bg-gray-50 rounded-2xl p-8 shadow-sm">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-sm font-medium text-gray-900">February 2026</div>
                  <div className="text-xs text-gray-400">Conference Room A</div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                {[
                  { time: '09:00', status: 'available' },
                  { time: '10:00', status: 'booked', label: 'Team Standup' },
                  { time: '11:00', status: 'available' },
                  { time: '12:00', status: 'available' },
                  { time: '13:00', status: 'booked', label: 'Project Review' },
                  { time: '14:00', status: 'available' },
                ].map((slot, i) => (
                  <div 
                    key={i}
                    className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${
                      slot.status === 'booked' 
                        ? 'bg-emerald-50' 
                        : 'bg-white border border-gray-100 hover:border-emerald-200 cursor-pointer'
                    }`}
                  >
                    <span className="text-xs font-medium text-gray-400 w-12">{slot.time}</span>
                    {slot.status === 'booked' ? (
                      <span className="text-xs font-medium text-emerald-700">{slot.label}</span>
                    ) : (
                      <span className="text-xs text-gray-300">Available</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Notification */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">Booking confirmed</div>
                  <div className="text-xs text-gray-400">Room A • 2pm-4pm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero3;
