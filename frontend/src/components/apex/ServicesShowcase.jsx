import React, { useEffect } from 'react';
import { SERVICES } from './designData';
import { startShowcase } from './showcase';

const ServicesShowcase = () => {
  useEffect(() => {
    window.SERVICES = SERVICES.map(({ name, desc, slug }) => ({ name, desc, slug }));
    window.loadFilm = async (name) => `/media/${name}.mp4`;
    window.SHOWCASE_LINKS = { book: '/contact', more: (slug) => `/services/${slug}` };
    return startShowcase();
  }, []);

  return (
    <section className="ax" aria-label="Our services">
      <div className="stage" data-s="0">
        <div className="side">
          <div className="tabs" role="tablist" aria-label="Choose a service" aria-orientation="vertical">
            {SERVICES.map((s, i) => (
              <button type="button" role="tab" id={`ax${i + 1}`} aria-controls="axinfo" aria-selected="false" tabIndex={i ? -1 : 0} key={s.slug}>
                {s.name}
              </button>
            ))}
          </div>
          <div className="info" id="axinfo" role="tabpanel" aria-live="polite">
            <p>Pick a job you'd love to stop doing by hand, and see what it looks like when we've built it for you.</p>
          </div>
        </div>
        <div className="view">
          <canvas aria-hidden="true" />
          <video muted loop playsInline preload="auto" />
          <div className="ctl"><button type="button" className="pp" aria-label="Pause" /></div>
        </div>
      </div>
      <p className="note">The films are examples. The names and figures in them are made up.</p>
    </section>
  );
};

export default ServicesShowcase;
