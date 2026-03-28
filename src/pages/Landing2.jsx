import React from 'react';
import Navbar2 from '../components/landing2/Navbar2';
import Hero2 from '../components/landing2/Hero2';
import About2 from '../components/landing2/About2';
import Features2 from '../components/landing2/Features2';
import Testimonials2 from '../components/landing2/Testimonials2';
import CTA2 from '../components/landing2/CTA2';
import Footer2 from '../components/landing2/Footer2';

const Landing2 = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f0] text-black overflow-x-hidden" style={{ fontFamily: "'Syne', sans-serif" }}>
      <Navbar2 />
      <Hero2 />
      <About2 />
      <Features2 />
      <Testimonials2 />
      <CTA2 />
      <Footer2 />
    </div>
  );
};

export default Landing2;
