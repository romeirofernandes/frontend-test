import React from 'react';

const Footer2 = () => {
  return (
    <footer className="bg-black text-[#f5f5f0]">
      <div className="max-w-[1800px] mx-auto">
        {/* Main Footer */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 border-b border-gray-800">
          {/* Brand */}
          <div className="p-8 md:p-12 lg:col-span-2 border-b md:border-b-0 md:border-r border-gray-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#f5f5f0] flex items-center justify-center">
                <span className="text-black text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>CB</span>
              </div>
              <span className="text-2xl font-black tracking-tighter" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                CAMPUSBOOK
              </span>
            </div>
            <p className="text-gray-400 max-w-xs mb-6">
              The modern platform for campus resource management. Built for institutions that refuse to settle for chaos.
            </p>
            <div className="flex gap-4">
              {['X', 'in', 'gh'].map((social, i) => (
                <a 
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-gray-700 flex items-center justify-center font-black text-sm hover:bg-[#f5f5f0] hover:text-black transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          {[
            { title: 'PRODUCT', links: ['Features', 'Pricing', 'Integrations', 'API Docs', 'Changelog'] },
            { title: 'COMPANY', links: ['About', 'Blog', 'Careers', 'Contact', 'Press'] },
            { title: 'LEGAL', links: ['Privacy', 'Terms', 'Security', 'GDPR', 'Cookies'] },
          ].map((section, i) => (
            <div key={i} className={`p-8 ${i < 2 ? 'border-b lg:border-b-0 lg:border-r border-gray-800' : ''}`}>
              <h4 className="text-xs font-black tracking-widest mb-6">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2026 CAMPUSBOOK. ALL RIGHTS RESERVED.
          </p>
          <div className="text-xs text-gray-600 tracking-widest">
            MADE WITH ◼ FOR INSTITUTIONS WORLDWIDE
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer2;
