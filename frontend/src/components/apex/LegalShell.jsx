import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const LegalShell = ({ title, updated, children }) => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.hash, location.pathname]);

  return (
    <div className="legal-page min-h-screen bg-white flex flex-col" style={{ fontFamily: 'Manrope, system-ui, sans-serif', color: '#010A81' }}>
      <Navbar light />
      <div className="wrap" style={{ maxWidth: 760, paddingTop: 120, paddingBottom: 64, flexGrow: 1 }}>
        <h1>{title}</h1>
        <p className="lead">Last updated: {updated}</p>
        <div style={{ marginTop: 40, display: 'grid', gap: 32, color: '#46518f', lineHeight: 1.6 }}>{children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default LegalShell;
