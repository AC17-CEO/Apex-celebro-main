import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Closer from './Closer';
import { BookingProvider } from './BookingContext';

const SitePage = ({ children, lightNav = false, closer, closerHeading, page, className = '' }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <BookingProvider>
      <div className={className} data-page={page}>
        <Navbar light={lightNav} />
        <main id="main">{children}</main>
        {closer ? <Closer heading={closerHeading} /> : null}
        <Footer />
      </div>
    </BookingProvider>
  );
};

export default SitePage;
