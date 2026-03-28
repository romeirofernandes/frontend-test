import React, { useState } from 'react';

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#1a1a1a] border-b-8 border-[#FFD600]">
      <nav className="max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between px-4 md:px-8 py-3">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-14 h-14 bg-[#FFD600] flex items-center justify-center rotate-[-3deg]">
              <span className="text-[#1a1a1a] text-3xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>CB</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-[#FFD600] text-xl font-black tracking-tight block" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                CAMPUSBOOK
              </span>
              <span className="text-[#666] text-[10px] font-bold tracking-[0.3em]">RESOURCE MGMT</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {['ABOUT', 'FEATURES', 'PROOF', 'CONTACT'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-5 py-3 text-xs font-bold tracking-[0.2em] text-[#888] hover:text-[#FFD600] hover:bg-[#FFD600]/10 transition-all duration-200"
              >
                {item}
              </a>
            ))}
            <a 
              href="#cta"
              className="ml-4 px-6 py-3 bg-[#FFD600] text-[#1a1a1a] text-xs font-black tracking-widest hover:bg-white transition-all duration-200"
            >
              START NOW →
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-12 h-12 bg-[#FFD600] flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <span className="text-[#1a1a1a] text-2xl font-black">{isOpen ? '×' : '☰'}</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-[#111] border-t-4 border-[#FFD600]">
            {['ABOUT', 'FEATURES', 'PROOF', 'CONTACT'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-8 py-5 text-sm font-bold tracking-widest text-[#888] border-b border-[#333] hover:text-[#FFD600] hover:bg-[#FFD600]/5"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <a 
              href="#cta"
              className="block px-8 py-5 bg-[#FFD600] text-[#1a1a1a] text-sm font-black tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              START NOW →
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar1;
