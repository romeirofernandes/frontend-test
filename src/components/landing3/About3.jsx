import React from 'react';

const About3 = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-gray-200 mb-8">
              <span className="text-xs font-medium text-gray-600">About us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-[1.15] tracking-tight mb-6">
              Built for the people
              <span className="block text-gray-400">who manage spaces</span>
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              We're former campus administrators who lived through the chaos of spreadsheets, 
              email chains, and double-bookings. We built CampusBook to be the solution we 
              always wanted.
            </p>

            <div className="space-y-6">
              {[
                { title: 'Simple by design', desc: 'No training needed. If you can send an email, you can book a room.' },
                { title: 'Real-time sync', desc: 'See availability instantly. Changes propagate across all devices in milliseconds.' },
                { title: 'Zero conflicts', desc: 'Our system mathematically prevents double-bookings. It\'s not possible.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{item.title}</div>
                    <div className="text-sm text-gray-500 mt-1">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div className="space-y-6">
              {/* Metric Cards */}
              {[
                { icon: '🏛', value: '150+', label: 'Institutions worldwide' },
                { icon: '📅', value: '2M+', label: 'Bookings processed' },
                { icon: '⏱', value: '99.9%', label: 'System uptime' },
              ].map((metric, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <span className="text-2xl">{metric.icon}</span>
                  <div>
                    <div className="text-2xl font-semibold text-gray-900">{metric.value}</div>
                    <div className="text-sm text-gray-400">{metric.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Logos */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="text-xs text-gray-400 mb-4">Trusted by leading institutions</div>
              <div className="flex flex-wrap gap-4">
                {['MIT', 'Stanford', 'Berkeley', 'Yale'].map((logo) => (
                  <span key={logo} className="text-gray-300 font-semibold">{logo}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About3;
