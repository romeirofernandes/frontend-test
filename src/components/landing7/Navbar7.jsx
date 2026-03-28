import React, { useState, useEffect } from 'react';

const Navbar7 = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl border-b border-black/5 py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="max-w-4xl mx-auto px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-violet-600 rounded-md flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">CB</span>
            </div>
            <span className="text-sm font-medium text-black tracking-tight">CampusBook</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['About', 'Features', 'Proof'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs text-black/40 hover:text-black transition-colors tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-xs text-black/40 hover:text-black transition-colors">
              Sign in
            </a>
            <a 
              href="#cta"
              className="px-4 py-2 bg-black text-white text-xs font-medium rounded-md hover:bg-black/80 transition-colors"
            >
              Get started
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-black transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-black transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-black transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-8 pb-4">
            <div className="space-y-4">
              {['About', 'Features', 'Proof'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-black/60 hover:text-black transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 border-t border-black/10 space-y-3">
                <a href="#" className="block text-black/60">Sign in</a>
                <a 
                  href="#cta"
                  className="block px-4 py-3 bg-black text-white text-sm font-medium rounded-md text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Get started
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar7;
