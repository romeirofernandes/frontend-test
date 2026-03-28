import React from 'react';

const About1 = () => {
  return (
    <section id="about" className="py-24 bg-[#111] relative">
      {/* Side Accent */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#FFD600]" />
      
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <div className="relative">
            <div className="bg-[#1a1a1a] border-4 border-[#333] p-8">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#333]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27ca40]" />
                <span className="text-[#555] text-xs font-mono ml-2">system_status.log</span>
              </div>
              
              {/* Terminal Content */}
              <div className="font-mono text-sm space-y-2">
                <div><span className="text-[#FFD600]">$</span> <span className="text-[#888]">checking booking system...</span></div>
                <div className="text-green-400">✓ Real-time sync: ACTIVE</div>
                <div className="text-green-400">✓ Conflict detection: ENABLED</div>
                <div className="text-green-400">✓ Auto-notifications: ON</div>
                <div className="text-green-400">✓ Mobile access: READY</div>
                <div className="text-[#FFD600] mt-4">→ All systems operational</div>
              </div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#FFD600] text-[#1a1a1a] px-6 py-4 rotate-3">
              <span className="text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>2026</span>
              <span className="block text-[10px] font-bold tracking-widest">READY</span>
            </div>
          </div>
          
          {/* Right - Content */}
          <div>
            <div className="inline-block bg-[#FFD600] text-[#1a1a1a] px-3 py-1 text-xs font-black tracking-widest mb-6">
              ABOUT US
            </div>
            
            <h2 
              className="text-5xl md:text-6xl font-black text-white leading-[0.95] mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              BUILT BY PEOPLE WHO
              <span className="text-[#FFD600]"> HATED</span> THE OLD WAY
            </h2>
            
            <p className="text-[#888] text-lg leading-relaxed mb-8">
              We were campus administrators. We dealt with the spreadsheets, the double-bookings, 
              the 3AM panic emails. When we couldn't find a solution that actually worked, we built one.
            </p>
            
            <div className="space-y-4">
              {[
                { title: 'NO LEARNING CURVE', desc: 'If you can click, you can book.' },
                { title: 'REAL-TIME EVERYTHING', desc: 'See availability the moment it changes.' },
                { title: 'ZERO CONFLICTS', desc: 'Our system literally prevents double-bookings.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-[#1a1a1a] border-l-4 border-[#FFD600]">
                  <span className="text-[#FFD600] text-xl">✓</span>
                  <div>
                    <div className="text-white font-black text-sm tracking-wider">{item.title}</div>
                    <div className="text-[#666] text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About1;
