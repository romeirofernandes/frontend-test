import React, { useState } from 'react';

const Navbar6 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#FFFEF8] border-b-2 border-black">
      {/* Top Strip */}
      <div className="border-b border-black/20 py-2">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          <span className="text-[10px] tracking-[0.3em] text-black/50">ESTABLISHED 2024</span>
          <span className="text-[10px] tracking-[0.3em] text-black/50">FEBRUARY 11, 2026</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#" className="flex flex-col items-center">
            <span 
              className="text-3xl md:text-4xl font-black tracking-tighter"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              THE CAMPUSBOOK
            </span>
            <span className="text-[8px] tracking-[0.5em] text-black/50 -mt-1">DAILY RESOURCE GAZETTE</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {['About', 'Features', 'Testimonials', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs tracking-widest hover:underline underline-offset-4"
              >
                {item.toUpperCase()}
              </a>
            ))}
            <a 
              href="#cta"
              className="px-5 py-2 bg-black text-[#FFFEF8] text-xs tracking-widest hover:bg-[#333] transition-colors"
            >
              SUBSCRIBE
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 border border-black flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <span className="text-xl">{isOpen ? '×' : '☰'}</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-black py-4">
            {['About', 'Features', 'Testimonials', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-3 text-sm tracking-widest border-b border-black/10"
                onClick={() => setIsOpen(false)}
              >
                {item.toUpperCase()}
              </a>
            ))}
            <a 
              href="#cta"
              className="block mt-4 py-3 bg-black text-[#FFFEF8] text-sm tracking-widest text-center"
              onClick={() => setIsOpen(false)}
            >
              SUBSCRIBE
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar6;
