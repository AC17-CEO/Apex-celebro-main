import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SERVICES } from './designData';

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open && window.innerWidth <= 900 ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const fly = (next) => {
    clearTimeout(timer.current);
    setOpen(next);
  };

  const current = (path) => (location.pathname === path ? 'page' : undefined);

  return (
    <>
      <a className="skip" href="#main">Apex Cerebro home</a>
      <header
        id="nav"
        className={open ? 'open' : ''}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') timer.current = setTimeout(() => fly(false), 180);
        }}
        onPointerMove={(e) => {
          if (e.target.closest('#fly')) clearTimeout(timer.current);
        }}
      >
        <div className="bar">
          <Link className="logo" to="/" aria-label="Apex Cerebro home" data-testid="brand-logo">
            <img src="/img/logo-white.svg" alt="" width="190" height="24" />
          </Link>
          <nav aria-label="Main">
            <button
              type="button"
              id="svcbtn"
              aria-expanded={open}
              aria-controls="fly"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') timer.current = setTimeout(() => fly(true), 90);
              }}
              onClick={(e) => fly(e.detail ? true : !open)}
            >
              Services
            </button>
            <Link to="/about" aria-current={current('/about')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>About</Link>
            <Link to="/pricing" aria-current={current('/pricing')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>Pricing</Link>
            <Link to="/calculator" aria-current={current('/calculator')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>Calculator</Link>
            <Link to="/example-plan" aria-current={current('/example-plan')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>Example plan</Link>
            <Link to="/faq" aria-current={current('/faq')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>FAQ</Link>
            <Link to="/contact" aria-current={current('/contact')} onPointerEnter={(e) => { if (e.pointerType === 'mouse') fly(false); }}>Contact</Link>
          </nav>
          <Link className="btn white sm" to="/contact" data-testid="nav-book-btn">Book your consultation</Link>
          <button type="button" id="menu" aria-expanded={open} aria-controls="fly" aria-label={open ? 'Close menu' : 'Menu'} onClick={() => fly(!open)}>
            <i /><i />
          </button>
        </div>
        <div id="fly">
          <div className="in">
            <div className="big">
              <p>Explore services</p>
              <div id="flysvc">
                {SERVICES.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>
                ))}
              </div>
              <Link to="/services">See all six</Link>
            </div>
            <div className="more">
              <p>Get started</p>
              <Link to="/contact">Book your consultation</Link>
              <Link to="/calculator">Savings calculator</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/example-plan">See an example plan</Link>
            </div>
            <div className="more">
              <p>Company</p>
              <Link to="/about">About us</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/support">Support</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>
      </header>
      <div id="shade" onClick={() => fly(false)} />
    </>
  );
};

export default Navbar;
