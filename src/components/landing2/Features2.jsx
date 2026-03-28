import React from 'react';

const Features2 = () => {
  const features = [
    {
      number: '01',
      title: 'REAL-TIME DASHBOARD',
      description: 'Every room, lab, and piece of equipment. Live status. Zero guesswork.',
      details: ['Live availability grid', 'Mobile-responsive', 'Instant updates'],
    },
    {
      number: '02',
      title: 'CONFLICT PREVENTION',
      description: 'Our system checks every request against existing bookings. No overlaps. Ever.',
      details: ['Smart validation', 'Buffer time support', 'Recurring clash detection'],
    },
    {
      number: '03',
      title: 'ROLE-BASED ACCESS',
      description: 'Students, faculty, and admins each see what they need. Nothing more, nothing less.',
      details: ['Custom permissions', 'Department grouping', 'SSO integration'],
    },
    {
      number: '04',
      title: 'APPROVAL WORKFLOWS',
      description: 'Auto-approve simple bookings. Route complex ones to the right people.',
      details: ['Configurable rules', 'Multi-level approval', 'Email notifications'],
    },
    {
      number: '05',
      title: 'ANALYTICS ENGINE',
      description: 'Understand utilization patterns. Make data-driven decisions about resources.',
      details: ['Usage reports', 'Peak time analysis', 'Export to CSV/PDF'],
    },
    {
      number: '06',
      title: 'SMART NOTIFICATIONS',
      description: 'Confirmations, reminders, changes. The right info at the right time.',
      details: ['Email + SMS + In-app', 'Custom schedules', 'Digest options'],
    },
  ];

  return (
    <section id="features" className="border-b-4 border-black">
      <div className="max-w-[1800px] mx-auto">
        {/* Section Header */}
        <div className="border-b-4 border-black px-4 md:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span 
              className="text-6xl font-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              03
            </span>
            <div className="border-l-4 border-black pl-4">
              <h2 
                className="text-3xl md:text-4xl font-black tracking-tighter"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                CORE FEATURES
              </h2>
              <p className="text-sm font-bold tracking-widest">WHAT YOU GET</p>
            </div>
          </div>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div 
              key={i}
              className={`p-8 md:p-10 border-b-4 border-black ${
                (i + 1) % 3 !== 0 ? 'lg:border-r-4' : ''
              } ${
                (i + 1) % 2 !== 0 ? 'md:border-r-4 lg:border-r-4' : 'md:border-r-0'
              } hover:bg-black hover:text-[#f5f5f0] transition-colors group`}
            >
              <div 
                className="text-6xl font-black text-gray-200 group-hover:text-gray-700 mb-4"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {feature.number}
              </div>
              
              <h3 
                className="text-2xl md:text-3xl font-black tracking-tighter mb-4"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {feature.title}
              </h3>
              
              <p className="text-gray-600 group-hover:text-gray-300 mb-6">
                {feature.description}
              </p>
              
              <ul className="space-y-2">
                {feature.details.map((detail, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <span className="w-2 h-2 bg-[#ff3333]" />
                    <span className="font-bold tracking-wide">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Tech Stack */}
        <div className="border-t-4 border-black bg-black text-[#f5f5f0]">
          <div className="px-4 md:px-8 py-8">
            <div className="text-xs font-bold tracking-widest mb-6">BUILT WITH MODERN TECH</div>
            <div className="flex flex-wrap gap-4">
              {[
                { name: 'REACT', desc: 'Frontend' },
                { name: 'TAILWIND', desc: 'Styling' },
                { name: 'NODE.JS', desc: 'Backend' },
                { name: 'EXPRESS', desc: 'API' },
                { name: 'POSTGRESQL', desc: 'Database' },
                { name: 'SUPABASE', desc: 'BaaS' },
              ].map((tech, i) => (
                <div key={i} className="border-2 border-[#f5f5f0] px-4 py-3">
                  <div className="font-black tracking-wider">{tech.name}</div>
                  <div className="text-xs text-gray-400">{tech.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features2;
