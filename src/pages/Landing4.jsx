import React from 'react';
import Navbar4 from '../components/landing4/Navbar4';
import Hero4 from '../components/landing4/Hero4';
import About4 from '../components/landing4/About4';
import Features4 from '../components/landing4/Features4';
import Testimonials4 from '../components/landing4/Testimonials4';
import CTA4 from '../components/landing4/CTA4';
import Footer4 from '../components/landing4/Footer4';

const Landing4 = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar4 />
      <Hero4 />
      <About4 />
      <Features4 />
      <Testimonials4 />
      <CTA4 />
      <Footer4 />
    </div>
  );
};

export default Landing4;
