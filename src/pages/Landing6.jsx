import React from 'react';
import Navbar6 from '../components/landing6/Navbar6';
import Hero6 from '../components/landing6/Hero6';
import About6 from '../components/landing6/About6';
import Features6 from '../components/landing6/Features6';
import Testimonials6 from '../components/landing6/Testimonials6';
import CTA6 from '../components/landing6/CTA6';
import Footer6 from '../components/landing6/Footer6';

const Landing6 = () => {
  return (
    <div className="min-h-screen bg-[#FFFEF8]" style={{ fontFamily: "'Syne', sans-serif" }}>
      <Navbar6 />
      <Hero6 />
      <About6 />
      <Features6 />
      <Testimonials6 />
      <CTA6 />
      <Footer6 />
    </div>
  );
};

export default Landing6;
