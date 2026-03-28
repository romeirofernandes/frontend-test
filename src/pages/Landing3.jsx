import React from 'react';
import Navbar3 from '../components/landing3/Navbar3';
import Hero3 from '../components/landing3/Hero3';
import About3 from '../components/landing3/About3';
import Features3 from '../components/landing3/Features3';
import Testimonials3 from '../components/landing3/Testimonials3';
import CTA3 from '../components/landing3/CTA3';
import Footer3 from '../components/landing3/Footer3';

const Landing3 = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar3 />
      <Hero3 />
      <About3 />
      <Features3 />
      <Testimonials3 />
      <CTA3 />
      <Footer3 />
    </div>
  );
};

export default Landing3;
