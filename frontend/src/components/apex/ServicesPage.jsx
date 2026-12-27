import React from 'react';
import { Link } from 'react-router-dom';
import SitePage from './SitePage';
import ServicesShowcase from './ServicesShowcase';
import { SERVICES } from './designData';

const ServicesPage = () => (
  <SitePage page="services" lightNav closer className="w2b">
    <article data-page="services" className="w2b">
      <section className="hero navy sub0">
        <h1>Six ways we take work off your plate.</h1>
        <p className="lead">From one simple automation to larger projects, each service is built around the tools you already use and the tasks that take up most of your time.</p>
      </section>
      <ServicesShowcase />
      <section className="wrap">
        <h2>Take a closer look.</h2>
        <div className="lineup" id="lineup">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>
              <img src={`/img/${i + 1}.jpg`} alt="" loading="lazy" />
              <h3>{s.name}</h3>
              <p>{s.line}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  </SitePage>
);

export default ServicesPage;
