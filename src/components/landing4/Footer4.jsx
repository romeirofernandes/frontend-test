import React from 'react';

const Footer4 = () => {
  return (
    <footer className="bg-[#0a0a0a] pt-16 pb-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
                <span className="text-black text-xs font-mono font-bold">cb</span>
              </div>
              <span className="text-white font-medium">campusbook</span>
            </div>
            <p className="text-zinc-600 text-sm leading-relaxed max-w-sm mb-6">
              The invisible booking system. Built for campuses that value efficiency.
            </p>
            <div className="flex gap-3">
              {['X', 'Li', 'Gh'].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="w-8 h-8 border border-white/10 flex items-center justify-center text-zinc-600 hover:text-white hover:border-white/20 transition-colors text-xs font-mono"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'API', 'Changelog'] },
            { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-zinc-500 text-xs font-mono uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-zinc-600 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-zinc-700 text-xs font-mono">
            © 2026 campusbook. all rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-zinc-600 text-xs font-mono">all systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer4;
