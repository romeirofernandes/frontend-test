import React from 'react';

const About5 = () => {
  return (
    <section id="about" className="py-24 border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Label */}
        <div className="mb-16">
          <span className="font-mono text-xs text-slate-400">// the problem</span>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 leading-tight mb-6">
              Campus scheduling is broken
            </h2>
            <p className="text-slate-500 leading-relaxed mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Most institutions still use spreadsheets, email threads, and paper forms to manage 
              room bookings. The result? Scheduling conflicts, wasted spaces, and hours of 
              unnecessary admin work every week.
            </p>
            
            <div className="space-y-4">
              {[
                { code: 'ERR_001', msg: 'Double booking detected' },
                { code: 'ERR_002', msg: 'Resource status unknown' },
                { code: 'ERR_003', msg: 'Approval chain broken' },
              ].map((error, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-red-50 border-l-2 border-red-400 font-mono text-xs">
                  <span className="text-red-500">{error.code}:</span>
                  <span className="text-slate-600">{error.msg}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6">
              <span className="font-mono text-xs text-slate-400">// the solution</span>
            </div>
            
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              One source of truth
            </h3>
            
            <p className="text-slate-500 leading-relaxed mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              CampusBook centralizes everything. Real-time availability, automatic conflict 
              prevention, role-based access, and streamlined approvals. Simple and elegant.
            </p>
            
            <div className="space-y-4">
              {[
                { status: 'OK', msg: 'All resources synced' },
                { status: 'OK', msg: 'Zero conflicts detected' },
                { status: 'OK', msg: 'Approvals processed' },
              ].map((success, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-emerald-50 border-l-2 border-emerald-400 font-mono text-xs">
                  <span className="text-emerald-500">{success.status}:</span>
                  <span className="text-slate-600">{success.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 pt-16 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '85%', label: 'reduction in admin time' },
              { value: '100%', label: 'conflict prevention' },
              { value: '< 3 sec', label: 'average booking time' },
              { value: '99.9%', label: 'uptime guarantee' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-semibold text-slate-900 font-mono mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400 font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About5;
