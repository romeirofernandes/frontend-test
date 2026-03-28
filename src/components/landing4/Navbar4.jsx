import React, { useState, useEffect } from 'react';

const Navbar4 = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
              <span className="text-black text-xs font-mono font-bold">cb</span>
            </div>
            <span className="text-base font-medium text-white tracking-tight">campusbook</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['about', 'features', 'testimonials'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="text-sm text-zinc-500 hover:text-white transition-colors font-mono"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">
              Log in
            </a>
            <a 
              href="#cta"
              className="px-5 py-2.5 bg-cyan-500 text-black text-sm font-medium hover:bg-cyan-400 transition-colors"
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
            <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-6 py-6 border-t border-white/10">
            <div className="space-y-4">
              {['about', 'features', 'testimonials'].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  className="block text-zinc-400 hover:text-white transition-colors font-mono"
                  onClick={() => setMobileOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <a href="#" className="block text-zinc-400 hover:text-white">Log in</a>
                <a 
                  href="#cta"
                  className="block px-5 py-3 bg-cyan-500 text-black text-sm font-medium text-center"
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

export default Navbar4;
