import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import SitePage from './SitePage';
import Film from './Film';
import IconPath from './IconPath';
import { SERVICES, getDesignService } from './designData';

const ServiceDetail = () => {
  const { id } = useParams();
  const s = getDesignService(id) || SERVICES[0];

  useEffect(() => {
    window.scrollTo(0, 0);
    const nodes = document.querySelectorAll('#service .lit');
    nodes.forEach((p) => {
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
  }, [id]);

  return (
    <SitePage page={`service-${s.slug}`} lightNav closer closerHeading={s.ask} className="w2b">
      <article data-page="service" className="w2b" id="service">
        <section className="shero">
          <p className="n">{s.name}</p>
          <h1>{s.line}</h1>
          <p className="lead">{s.desc}</p>
          <div className="cta">
            <Link className="btn" to="/contact">Book your consultation</Link>
            <Link className="link" to="/pricing">See pricing</Link>
          </div>
          <div className={`panel${s.light ? ' light' : ''}`}>
            <Film name={s.film} alt={`${s.name} film`} service light={s.light} />
          </div>
        </section>
        <section className="wrap"><p className="lit" style={{ marginTop: 0 }}>{s.intro}</p></section>
        <section className="wrap flush">
          <div className="pts">
            {s.pts.map((p) => (
              <div className="tile" key={p[0]}><IconPath d={p[1]} /><h3>{p[0]}</h3></div>
            ))}
            <div className="tile blue out"><h3>{s.out}</h3></div>
          </div>
          <p className="note">The film is an example. The names and figures in it are made up.</p>
        </section>
        <section className="mist">
          <div className="wrap">
            <h2>Explore the rest.</h2>
            <div className="next">
              {SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
                <Link key={x.slug} to={`/services/${x.slug}`}>{x.name}</Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </SitePage>
  );
};

export default ServiceDetail;
