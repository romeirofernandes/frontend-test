import React from 'react';

const About7 = () => {
  return (
    <section id="about" className="py-24 bg-black/[0.02]">
      <div className="max-w-4xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-xs text-violet-600 font-medium tracking-wide">About</span>
            
            <h2 className="text-3xl md:text-4xl font-medium text-black leading-tight tracking-tight mt-4 mb-6">
              Built from
              <span className="text-black/30"> frustration</span>
            </h2>

            <p className="text-black/50 leading-relaxed mb-8">
              We spent years dealing with campus scheduling chaos. The double-bookings, 
              the email chains, the endless confusion. So we built something better.
            </p>

            <div className="space-y-4">
              {[
                { label: 'Intuitive', desc: 'No training required' },
                { label: 'Instant', desc: 'Real-time sync everywhere' },
                { label: 'Infallible', desc: 'Conflicts are impossible' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-violet-600 text-xs font-medium">{i + 1}</span>
                  </div>
                  <div>
                    <span className="font-medium text-black text-sm">{item.label}</span>
                    <span className="text-black/30 text-sm ml-2">— {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="space-y-4">
            {[
              { value: '150+', label: 'Institutions' },
              { value: '2M+', label: 'Bookings' },
              { value: '0', label: 'Conflicts' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-black/5">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-medium text-black">{stat.value}</span>
                  <span className="text-xs text-black/30">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About7;
