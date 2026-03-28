import React from 'react';

const Footer6 = () => {
  return (
    <footer className="bg-[#FFFEF8] pt-12 pb-6 border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b-2 border-black">
          {/* Masthead */}
          <div className="lg:col-span-2">
            <h3 
              className="text-2xl font-black mb-2"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              THE CAMPUSBOOK
            </h3>
            <p className="text-xs tracking-[0.3em] text-black/50 mb-4">DAILY RESOURCE GAZETTE</p>
            <p className="text-sm text-black/60 max-w-sm leading-relaxed" style={{ fontFamily: "Georgia, serif" }}>
              The definitive resource booking platform for modern educational institutions. 
              Trusted by 150+ campuses worldwide.
            </p>
            <div className="flex gap-3 mt-6">
              {['T', 'L', 'G'].map((social) => (
                <a 
                  key={social}
                  href="#"
                  className="w-8 h-8 border border-black flex items-center justify-center text-xs font-bold hover:bg-black hover:text-[#FFFEF8] transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'SECTIONS', links: ['Features', 'Pricing', 'Integrations', 'API Docs'] },
            { title: 'COMPANY', links: ['About', 'Careers', 'Press Room', 'Contact'] },
            { title: 'LEGAL', links: ['Privacy Policy', 'Terms of Use', 'Security', 'GDPR'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-xs font-bold tracking-widest mb-4 pb-2 border-b border-black/20">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-sm text-black/60 hover:text-black transition-colors"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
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
          <div className="text-xs text-black/40">
            © 2026 The CampusBook. All rights reserved.
          </div>
          <div className="text-xs text-black/40 italic" style={{ fontFamily: "Georgia, serif" }}>
            "All the booking news that's fit to print"
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer6;
