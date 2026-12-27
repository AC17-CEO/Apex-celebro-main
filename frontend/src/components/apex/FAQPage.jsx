import React from 'react';
import SitePage from './SitePage';
import { FAQS } from './designData';

const FAQPage = () => (
  <SitePage page="faq" closer closerHeading="Still have a question?">
    <article data-page="faq">
      <section className="hero navy sub0">
        <h1>Questions, answered.</h1>
        <p className="lead">Everything you need to know about working with us.</p>
      </section>
      <section className="wrap flush faq" id="faqs">
        {FAQS.map((q, i) => (
          <details name="q" open={i === 0} key={q[0]} data-testid={`faq-item-${i}`}>
            <summary>{q[0]}</summary>
            <p>{q[1]}</p>
          </details>
        ))}
      </section>
    </article>
  </SitePage>
);

export default FAQPage;
