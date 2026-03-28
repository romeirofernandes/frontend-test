import React from 'react';
import Navbar1 from '../components/landing1/Navbar1';
import Hero1 from '../components/landing1/Hero1';
import About1 from '../components/landing1/About1';
import Features1 from '../components/landing1/Features1';
import Testimonials1 from '../components/landing1/Testimonials1';
import CTA1 from '../components/landing1/CTA1';
import Footer1 from '../components/landing1/Footer1';

const Landing1 = () => {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white overflow-x-hidden" style={{ fontFamily: "'Syne', sans-serif" }}>
      <Navbar1 />
      <Hero1 />
      <About1 />
      <Features1 />
      <Testimonials1 />
      <CTA1 />
      <Footer1 />
    </div>
  );
};

export default Landing1;
