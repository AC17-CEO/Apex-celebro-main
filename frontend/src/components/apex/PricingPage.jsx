import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Pricing from './Pricing';

const PricingPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-white">
      <Navbar />
      <Pricing />
      <Footer />
    </div>
  );
};

export default PricingPage;
