import React from 'react';
import Navbar7 from '../components/landing7/Navbar7';
import Hero7 from '../components/landing7/Hero7';
import About7 from '../components/landing7/About7';
import Features7 from '../components/landing7/Features7';
import Testimonials7 from '../components/landing7/Testimonials7';
import CTA7 from '../components/landing7/CTA7';
import Footer7 from '../components/landing7/Footer7';

const Landing7 = () => {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar7 />
      <Hero7 />
      <About7 />
      <Features7 />
      <Testimonials7 />
      <CTA7 />
      <Footer7 />
    </div>
  );
};

export default Landing7;
