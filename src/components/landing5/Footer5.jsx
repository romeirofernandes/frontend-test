import React from 'react';

const Footer5 = () => {
  const links = {
    product: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'],
    company: ['About', 'Blog', 'Careers', 'Contact'],
    resources: ['Docs', 'Help', 'Community', 'Status'],
    legal: ['Privacy', 'Terms', 'Security'],
  };

  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto px-6">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-slate-900 flex items-center justify-center">
                <span className="text-white text-xs font-mono font-bold">cb</span>
              </div>
              <span className="text-base font-semibold text-slate-900 tracking-tight">campusbook</span>
            </a>
            <p className="text-sm text-slate-500 mb-6 max-w-xs" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Simple, elegant campus resource management.
            </p>
            <div className="flex gap-3">
              {['tw', 'gh', 'li'].map((social, i) => (
                <a 
                  key={i}
                  href="#"
                  className="w-8 h-8 border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-300 hover:text-slate-600 transition-colors font-mono text-xs"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-mono text-xs text-slate-400 mb-4">{title}</h4>
              <ul className="space-y-2">
                {items.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-900 transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400 font-mono">
            © 2026 campusbook
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
            <a href="#" className="hover:text-slate-600 transition-colors">privacy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">terms</a>
            <a href="#" className="hover:text-slate-600 transition-colors">cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer5;
