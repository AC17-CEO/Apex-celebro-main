import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from './BookingContext';
import { PLANS, gbp } from './designData';

const Pricing = () => {
  const { openSession } = useBooking();
  const rootRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const cards = [...root.querySelectorAll('.card.glass, .plans > div')];
    const onMove = (e) => {
      const card = e.currentTarget;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onTap = (e) => {
      if (!window.matchMedia('(hover:none)').matches) return;
      const card = e.currentTarget;
      setActive(card.dataset.card);
    };
    cards.forEach((card) => {
      card.addEventListener('pointermove', onMove);
      card.addEventListener('click', onTap);
    });
    return () => {
      cards.forEach((card) => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('click', onTap);
      });
    };
  }, []);

  return (
    <div ref={rootRef} data-page="pricing" className="dark-page">
      <section className="hero navy sub0">
        <h1>Start with a consultation. Build only if it’s right for you.</h1>
        <p className="lead">Every project is scoped and priced in writing before we start.</p>
      </section>
      <section className="navy flush">
        <div className="wrap">
          <h2>Step 1: Start with a consultation</h2>
          <div className="two">
            <div className={`card glass${active === '45' ? ' on' : ''}`} data-card="45" data-testid="consult-120">
              <div className="top"><h3>Focused Deep-Dive</h3><b>£120</b></div>
              <p>45 minutes</p>
              <p>One task looked at in detail, live screen-share, written action summary within 3 working days.</p>
              <button type="button" className="btn" data-testid="pricing-booking-cta-120" onClick={() => openSession(45)}>Book my 45-minute session</button>
            </div>
            <div className={`card glass${active === '90' ? ' on' : ''}`} data-card="90" data-testid="consult-250">
              <div className="top"><h3>Full Review Strategy Session</h3><b>£250</b></div>
              <p>90 minutes</p>
              <p>Full review of your processes, prioritised automation plan, value and investment estimate, written plan within 3 working days.</p>
              <button type="button" className="btn" data-testid="pricing-booking-cta-250" onClick={() => openSession(90)}>Book my 90-minute session</button>
            </div>
          </div>
          <p className="mid"><Link className="link" to="/example-plan" data-testid="pricing-example-plan">See an example plan</Link> <Link className="link" style={{ marginLeft: 22 }} to="/calculator" data-testid="pricing-calculator">Work out your savings</Link></p>
        </div>
      </section>
      <section className="navy flush">
        <div className="wrap">
          <h2>Step 2: Build and support</h2>
          <p className="lead">If you go ahead, each plan is a one-time build plus a monthly retainer. The retainer covers a dedicated developer who monitors, fixes and updates your system. No hourly billing. Every cost is agreed in writing before we start.</p>
        </div>
        <div className="plans" id="plans" tabIndex={0} aria-label="Plans">
          {PLANS.map((p) => (
            <div key={p[0]} className={active === p[0] ? 'on' : ''} data-card={p[0]} data-testid={`plan-${p[0].toLowerCase().replace(/[^a-z]+/g, '-')}`}>
              <h3>{p[0]}</h3>
              <p>{p[1]}</p>
              <p className="price">{gbp(p[2])}</p>
              <p>{p[3]}</p>
              <div className="ret"><span>Monthly retainer</span><p><b>{gbp(p[4])}</b> a month</p></div>
              <ul>{p[5].map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className="link" to="/contact">Book a consultation first</Link>
            </div>
          ))}
        </div>
        <p className="wrap note">Build fees can be paid in full upfront or in stages. Retainers have a 12-month minimum term. All fees, including any for leaving, are set out in your agreement before you sign.</p>
      </section>
    </div>
  );
};

export default Pricing;
