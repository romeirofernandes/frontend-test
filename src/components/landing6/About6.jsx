import React from 'react';

const About6 = () => {
  return (
    <section id="about" className="bg-[#FFFEF8] py-16 border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.5em] text-black/50">SPECIAL REPORT</span>
          <h2 
            className="text-4xl md:text-5xl font-black mt-2"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            THE ORIGIN STORY
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mt-4" />
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Column 1 */}
          <div className="text-justify" style={{ fontFamily: "Georgia, serif" }}>
            <p className="text-lg leading-relaxed mb-4 first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-2">
              The year was 2023. Campus administrators across the globe faced an epidemic 
              of scheduling chaos. Double-bookings plagued every institution. Email chains 
              stretched to absurd lengths. Spreadsheets crumbled under their own weight.
            </p>
            <p className="leading-relaxed mb-4">
              A group of former university administrators decided enough was enough. They had 
              lived through the nightmare—they knew exactly what was broken and precisely how 
              to fix it.
            </p>
            <p className="leading-relaxed">
              After 18 months of development, CampusBook emerged: a system so intuitive it 
              required no training, so robust it made conflicts impossible, and so reliable 
              it achieved 99.9% uptime from day one.
            </p>
          </div>

          {/* Column 2 */}
          <div className="text-justify" style={{ fontFamily: "Georgia, serif" }}>
            <p className="leading-relaxed mb-4">
              The results were immediate and dramatic. Early adopters reported complete 
              elimination of scheduling conflicts within the first week. Staff adoption 
              rates exceeded 95% without any formal training sessions.
            </p>
            <p className="leading-relaxed mb-4">
              "We went from spending 4 hours daily on scheduling to spending zero," reports 
              one facilities director at a major research university. "It's not an 
              improvement—it's a complete transformation."
            </p>
            <p className="leading-relaxed">
              Today, over 150 institutions trust CampusBook with their resource management. 
              The system has processed more than 2 million bookings without a single 
              unresolved conflict.
            </p>
          </div>
        </div>

        {/* Key Points */}
        <div className="grid md:grid-cols-3 gap-6 mt-12 pt-8 border-t-2 border-black">
          {[
            { icon: '✦', title: 'NO LEARNING CURVE', desc: 'Click to book. That\'s the entire training.' },
            { icon: '✦', title: 'REAL-TIME SYNC', desc: 'Every device. Every user. Always current.' },
            { icon: '✦', title: 'ZERO CONFLICTS', desc: 'Mathematically impossible to double-book.' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <span className="text-2xl">{item.icon}</span>
              <h4 
                className="text-lg font-black mt-2 mb-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {item.title}
              </h4>
              <p className="text-sm text-black/60" style={{ fontFamily: "Georgia, serif" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About6;
