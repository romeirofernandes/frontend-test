import React from 'react';

const Footer7 = () => {
  return (
    <footer className="bg-black/[0.02] py-12">
      <div className="max-w-4xl mx-auto px-8">
        <div className="grid md:grid-cols-4 gap-8 pb-8 border-b border-black/5">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center">
                <span className="text-white text-[8px] font-bold">CB</span>
              </div>
              <span className="text-sm font-medium text-black">CampusBook</span>
            </div>
            <p className="text-xs text-black/40 leading-relaxed">
              Beautiful simplicity for campus resource management.
            </p>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'API'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers'] },
            { title: 'Legal', links: ['Privacy', 'Terms'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-xs font-medium text-black/60 mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-black/40 hover:text-black transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-black/30">
            © 2026 CampusBook
          </div>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn'].map((social) => (
              <a key={social} href="#" className="text-xs text-black/30 hover:text-black transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer7;
