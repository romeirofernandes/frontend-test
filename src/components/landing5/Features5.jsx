import React from 'react';

const Features5 = () => {
  const features = [
    {
      id: '01',
      title: 'real-time dashboard',
      description: 'See every resource at a glance. Live status updates across all devices.',
      tags: ['live-sync', 'mobile-ready'],
    },
    {
      id: '02',
      title: 'conflict prevention',
      description: 'Every booking is validated automatically. Double-bookings are impossible.',
      tags: ['auto-validate', 'zero-conflicts'],
    },
    {
      id: '03',
      title: 'role-based access',
      description: 'Students, faculty, admins—each role sees exactly what they need.',
      tags: ['permissions', 'sso'],
    },
    {
      id: '04',
      title: 'approval workflows',
      description: 'Auto-approve simple requests. Escalate high-value resources.',
      tags: ['configurable', 'notifications'],
    },
    {
      id: '05',
      title: 'analytics',
      description: 'Understand resource utilization. Make data-driven decisions.',
      tags: ['reports', 'export'],
    },
    {
      id: '06',
      title: 'notifications',
      description: 'Confirmations, reminders, changes—delivered how you want them.',
      tags: ['email', 'sms', 'in-app'],
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Label */}
        <div className="mb-8">
          <span className="font-mono text-xs text-slate-400">// features</span>
        </div>

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight mb-4">
            Everything you need
          </h2>
          <p className="text-slate-500" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Simple, powerful features that actually solve problems. No bloat.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className="group p-6 bg-white border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-xs text-slate-300">{feature.id}</span>
                <div className="w-2 h-2 bg-slate-200 group-hover:bg-emerald-400 transition-colors" />
              </div>
              
              <h3 className="font-mono text-sm text-slate-900 mb-2">
                {feature.title}
              </h3>
              
              <p className="text-sm text-slate-500 mb-4 leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {feature.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {feature.tags.map((tag, i) => (
                  <span 
                    key={i}
                    className="px-2 py-1 bg-slate-100 text-slate-500 font-mono text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="mt-20 pt-12 border-t border-slate-200">
          <div className="mb-8">
            <span className="font-mono text-xs text-slate-400">// tech stack</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {[
              { name: 'React', color: 'bg-cyan-100 text-cyan-700' },
              { name: 'Tailwind', color: 'bg-sky-100 text-sky-700' },
              { name: 'Node.js', color: 'bg-green-100 text-green-700' },
              { name: 'Express', color: 'bg-slate-100 text-slate-700' },
              { name: 'PostgreSQL', color: 'bg-blue-100 text-blue-700' },
              { name: 'Supabase', color: 'bg-emerald-100 text-emerald-700' },
            ].map((tech, i) => (
              <span 
                key={i}
                className={`px-4 py-2 ${tech.color} font-mono text-xs font-medium`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features5;
