import React from 'react';

const Footer1 = () => {
  return (
    <footer className="bg-[#0d0d0d] pt-20 pb-8">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-[#333]">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#FFD600] flex items-center justify-center">
                <span className="text-[#1a1a1a] text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>CB</span>
              </div>
              <span className="text-white text-xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                CAMPUSBOOK
              </span>
            </div>
            <p className="text-[#666] text-sm leading-relaxed max-w-sm mb-6">
              The resource booking platform built for modern campuses. 
              Zero conflicts. Maximum efficiency. Complete visibility.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="w-10 h-10 bg-[#222] flex items-center justify-center text-[#888] hover:bg-[#FFD600] hover:text-[#1a1a1a] transition-colors text-xs font-bold"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          {[
            { title: 'PRODUCT', links: ['Features', 'Pricing', 'Integrations', 'API', 'Changelog'] },
            { title: 'COMPANY', links: ['About', 'Careers', 'Blog', 'Press', 'Contact'] },
            { title: 'LEGAL', links: ['Privacy', 'Terms', 'Security', 'GDPR', 'Accessibility'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-[#FFD600] text-xs font-black tracking-widest mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#666] hover:text-white transition-colors text-sm">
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
          <div className="text-[#555] text-xs">
            © 2026 CampusBook. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold tracking-widest text-[#555]">BACKED BY</span>
            <div className="flex gap-4">
              {['Y Combinator', 'a16z'].map((investor) => (
                <span key={investor} className="text-sm text-[#444] font-bold">{investor}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Stripe */}
      <div 
        className="mt-8 h-2"
        style={{
          background: `repeating-linear-gradient(
            -45deg,
            #FFD600,
            #FFD600 10px,
            #0d0d0d 10px,
            #0d0d0d 20px
          )`
        }}
      />
    </footer>
  );
};

export default Footer1;
