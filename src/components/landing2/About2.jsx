import React from 'react';

const About2 = () => {
  return (
    <section id="about" className="border-b-4 border-black">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div className="border-b-4 border-black px-4 md:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span 
              className="text-6xl font-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              02
            </span>
            <div className="border-l-4 border-black pl-4">
              <h2 
                className="text-3xl md:text-4xl font-black tracking-tighter"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                THE PROBLEM
              </h2>
              <p className="text-sm font-bold tracking-widest">WE'RE SOLVING</p>
            </div>
          </div>
          <div className="text-sm font-bold tracking-widest text-gray-500">
            SCROLL ↓
          </div>
        </div>
        
        {/* Content Grid */}
        <div className="grid lg:grid-cols-2">
          {/* Left - Problem */}
          <div className="border-b-4 lg:border-b-0 lg:border-r-4 border-black p-8 md:p-12">
            <div className="inline-block bg-black text-[#f5f5f0] px-4 py-2 mb-8">
              <span className="text-xs font-bold tracking-widest">THE OLD WAY</span>
            </div>
            
            <h3 
              className="text-4xl md:text-5xl font-black tracking-tighter mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              CHAOS BY DEFAULT
            </h3>
            
            <div className="space-y-6">
              {[
                { icon: '✗', text: 'Spreadsheets nobody updates' },
                { icon: '✗', text: 'Email threads lost in inboxes' },
                { icon: '✗', text: 'Double-bookings every week' },
                { icon: '✗', text: 'No visibility into availability' },
                { icon: '✗', text: 'Hours wasted on coordination' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-2 border-black">
                  <span className="text-2xl font-black text-[#ff3333]">{item.icon}</span>
                  <span className="font-bold">{item.text}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-[#ff3333]/10 border-l-4 border-[#ff3333]">
              <p className="text-lg font-bold">
                "We used to spend 12 hours a week just handling booking conflicts."
              </p>
              <p className="text-sm text-gray-600 mt-2">— Facilities Manager, Large University</p>
            </div>
          </div>
          
          {/* Right - Solution */}
          <div className="p-8 md:p-12 bg-black text-[#f5f5f0]">
            <div className="inline-block bg-[#f5f5f0] text-black px-4 py-2 mb-8">
              <span className="text-xs font-bold tracking-widest">THE CAMPUSBOOK WAY</span>
            </div>
            
            <h3 
              className="text-4xl md:text-5xl font-black tracking-tighter mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ORDER BY DESIGN
            </h3>
            
            <div className="space-y-6">
              {[
                { icon: '✓', text: 'One source of truth for all resources' },
                { icon: '✓', text: 'Instant booking, instant confirmation' },
                { icon: '✓', text: 'Automatic conflict prevention' },
                { icon: '✓', text: 'Real-time availability at a glance' },
                { icon: '✓', text: 'Admin time freed for real work' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-2 border-[#f5f5f0]">
                  <span className="text-2xl font-black text-green-400">{item.icon}</span>
                  <span className="font-bold">{item.text}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-white/10 border-l-4 border-green-400">
              <p className="text-lg font-bold">
                "Now it's down to zero. The system just handles it."
              </p>
              <p className="text-sm text-gray-400 mt-2">— Same Manager, 3 Months Later</p>
            </div>
          </div>
        </div>
        
        {/* Bottom Stats Bar */}
        <div className="border-t-4 border-black grid grid-cols-2 md:grid-cols-4">
          {[
            { value: '85%', label: 'Less admin time' },
            { value: '100%', label: 'Conflict prevention' },
            { value: '3 sec', label: 'Average booking' },
            { value: '99.9%', label: 'Uptime SLA' },
          ].map((stat, i) => (
            <div 
              key={i} 
              className={`p-6 md:p-8 text-center ${i < 3 ? 'border-r-4 border-black' : ''} ${i < 2 ? 'border-b-4 md:border-b-0' : ''}`}
            >
              <div 
                className="text-4xl md:text-5xl font-black"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-bold tracking-widest text-gray-600 mt-2">
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About2;
