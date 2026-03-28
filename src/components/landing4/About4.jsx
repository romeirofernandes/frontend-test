import React from 'react';

const About4 = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-white/5 mb-8 font-mono text-xs">
              <span className="text-zinc-500">about.md</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-[1.15] tracking-tight mb-6">
              Built by admins,
              <span className="block text-zinc-600">for admins</span>
            </h2>

            <p className="text-zinc-500 leading-relaxed mb-8">
              We spent years wrestling with campus scheduling chaos. The spreadsheets, 
              the conflicts, the endless email chains. So we built something better—a 
              system that just works.
            </p>

            <div className="space-y-4">
              {[
                { label: 'Zero learning curve', desc: 'Click to book. That\'s it.' },
                { label: 'Real-time sync', desc: 'Updates propagate in milliseconds.' },
                { label: 'Conflict-free', desc: 'Double bookings are impossible.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 border border-white/10 bg-white/[0.02]">
                  <span className="text-cyan-500 mt-0.5">→</span>
                  <div>
                    <div className="text-white font-medium text-sm">{item.label}</div>
                    <div className="text-zinc-600 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="space-y-4">
            {[
              { icon: '◉', value: '150+', label: 'Institutions using CampusBook' },
              { icon: '◉', value: '2.1M', label: 'Bookings processed this year' },
              { icon: '◉', value: '0', label: 'Scheduling conflicts reported' },
            ].map((stat, i) => (
              <div key={i} className="p-6 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-cyan-500 text-xs">{stat.icon}</span>
                  <span className="text-3xl font-semibold text-white font-mono">{stat.value}</span>
                </div>
                <div className="text-sm text-zinc-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About4;
