import React, { useEffect } from 'react';
import SitePage from './SitePage';
import { BELIEFS } from './designData';

const AboutPage = () => {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-page="about"] .lit');
    nodes.forEach((p) => {
      if (p.dataset.split) return;
      p.dataset.split = '1';
      p.innerHTML = p.textContent.split(' ').map((w) => `<s>${w}</s>`).join(' ');
    });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => {
      nodes.forEach((p) => {
        const r = p.getBoundingClientRect();
        const w = p.children;
        const k = calm ? 1 : (window.innerHeight * 0.86 - r.top) / (r.height + window.innerHeight * 0.34);
        for (let i = 0; i < w.length; i += 1) w[i].classList.toggle('y', i / w.length < k);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <SitePage page="about" closer closerHeading="Let’s find the hours hiding in your week.">
      <article data-page="about">
        <section className="hero navy">
          <h1>We turn repetitive tasks into systems that run themselves.</h1>
          <p className="lead">Apex Cerebro is an AI automation consultancy for businesses of every size, from sole traders to large companies. Anyone tired of losing hours to admin and paperwork.</p>
          <img className="abimg" src="/img/build.jpg" alt="Inbox, calendar, CRM and invoices joined by lines of light" />
        </section>
        <section className="wrap why">
          <h2>Software should do the boring work.</h2>
          <p className="lit">Whether you work on your own or run a large company, the same thing happens: the apps multiply, the inbox fills up and the paperwork never stops. Hours that should go on your real work get spent copying information from one place to another.</p>
          <p className="lit">We started Apex Cerebro to fix exactly that. We set up AI tools and automations that take on the repetitive jobs, like reading documents, answering routine messages and keeping your apps up to date. Anything that needs a human is passed straight to you.</p>
          <p className="lit">No jargon. Just simple systems that give you your time back.</p>
        </section>
        <section className="navy band">
          <div className="wrap facts">
            <div><b>45 min</b><p>to find your first automation</p></div>
            <div><b>3 working days</b><p>to get your written plan after the call</p></div>
            <div><b>1 business day</b><p>reply to every enquiry</p></div>
            <div><b>£0</b><p>surprise invoices: every cost agreed before we start</p></div>
          </div>
        </section>
        <section className="wrap">
          <h2>The principles behind every build.</h2>
          <div className="bento four" id="beliefs">
            {BELIEFS.map((b) => (
              <div className={`tile ${b[2]}`} key={b[0]}><h3>{b[0]}</h3><p>{b[1]}</p></div>
            ))}
          </div>
        </section>
        <section className="mist">
          <div className="wrap">
            <h2>Three steps. Fixed scope.</h2>
            <div className="three plain">
              <div><h3>Map</h3><p>We look at the tasks taking up most of your time and agree exactly what the finished result should do.</p></div>
              <div><h3>Build</h3><p>We set up the automation, connect it to the tools you already use and test it thoroughly.</p></div>
              <div><h3>Hand over</h3><p>We switch it on, show you how it works and give you simple instructions to keep. Then it runs in the background.</p></div>
            </div>
          </div>
        </section>
      </article>
    </SitePage>
  );
};

export default AboutPage;
