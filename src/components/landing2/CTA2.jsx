import React from 'react';

const CTA2 = () => {
  return (
    <section id="cta" className="border-b-4 border-black bg-[#ff3333] text-white">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-white text-black px-4 py-2 mb-8">
              <span className="text-xs font-black tracking-widest">START NOW</span>
            </div>
            
            <h2 
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              READY TO<br />
              FIX YOUR<br />
              SCHEDULING?
            </h2>
            
            <p className="text-xl font-medium mb-8 max-w-lg">
              30-day free trial. No credit card. Setup in under an hour. 
              Join 150+ institutions who've already made the switch.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#"
                className="group inline-flex items-center justify-center gap-4 px-10 py-6 bg-white text-black font-black text-lg tracking-widest hover:bg-black hover:text-white border-4 border-white transition-colors"
              >
                START FREE TRIAL
                <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
              </a>
              <a 
                href="#"
                className="inline-flex items-center justify-center px-10 py-6 border-4 border-white font-black text-lg tracking-widest hover:bg-white hover:text-[#ff3333] transition-colors"
              >
                BOOK A DEMO
              </a>
            </div>
          </div>
          
          {/* Right - Form-like Card */}
          <div className="bg-white text-black p-8 md:p-12 border-4 border-black">
            <h3 
              className="text-2xl font-black tracking-tighter mb-6"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              GET STARTED IN MINUTES
            </h3>
            
            <div className="space-y-4 mb-8">
              {[
                { step: '01', text: 'Create your admin account' },
                { step: '02', text: 'Add your resources (rooms, labs, equipment)' },
                { step: '03', text: 'Invite your users' },
                { step: '04', text: 'Start booking!' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-2 border-black">
                  <span 
                    className="text-xl font-black text-gray-300"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {item.step}
                  </span>
                  <span className="font-bold">{item.text}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="w-6 h-6 bg-green-500 text-white flex items-center justify-center font-black">✓</span>
                <span className="font-bold">No credit card required</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-6 h-6 bg-green-500 text-white flex items-center justify-center font-black">✓</span>
                <span className="font-bold">30-day full-featured trial</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-6 h-6 bg-green-500 text-white flex items-center justify-center font-black">✓</span>
                <span className="font-bold">Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA2;
