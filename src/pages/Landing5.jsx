import React from 'react';
import Navbar5 from '../components/landing5/Navbar5';
import Hero5 from '../components/landing5/Hero5';
import About5 from '../components/landing5/About5';
import Features5 from '../components/landing5/Features5';
import Testimonials5 from '../components/landing5/Testimonials5';
import CTA5 from '../components/landing5/CTA5';
import Footer5 from '../components/landing5/Footer5';

const Landing5 = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden" style={{ fontFamily: "'Space Mono', monospace" }}>
      <Navbar5 />
      <Hero5 />
      <About5 />
      <Features5 />
      <Testimonials5 />
      <CTA5 />
      <Footer5 />
    </div>
  );
};

export default Landing5;
