import React, { useState } from 'react';

const Navbar2 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b-4 border-black bg-[#f5f5f0]">
      <nav className="max-w-[1800px] mx-auto">
        <div className="flex items-center justify-between px-4 md:px-8 py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-12 h-12 bg-black flex items-center justify-center">
              <span className="text-[#f5f5f0] text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>CB</span>
            </div>
            <span className="text-2xl font-black tracking-tighter hidden md:block" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              CAMPUSBOOK
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center">
            {['ABOUT', 'FEATURES', 'PROOF', 'CONTACT'].map((item, i) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-6 py-4 text-sm font-bold tracking-widest border-l-2 border-black hover:bg-black hover:text-[#f5f5f0] transition-all duration-200"
              >
                {item}
              </a>
            ))}
            <a 
              href="#cta"
              className="px-8 py-4 bg-[#ff3333] text-white text-sm font-bold tracking-widest border-l-4 border-black hover:bg-black transition-all duration-200"
            >
              GET STARTED →
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-12 h-12 border-2 border-black flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <span className="text-2xl font-black">{isOpen ? '×' : '≡'}</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t-4 border-black">
            {['ABOUT', 'FEATURES', 'PROOF', 'CONTACT'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-8 py-6 text-lg font-bold tracking-widest border-b-2 border-black hover:bg-black hover:text-[#f5f5f0] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <a 
              href="#cta"
              className="block px-8 py-6 bg-[#ff3333] text-white text-lg font-bold tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              GET STARTED →
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar2;
