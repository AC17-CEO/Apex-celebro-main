import React from 'react';
import { Link } from 'react-router-dom';
import SitePage from './SitePage';

const NotFoundPage = () => (
  <SitePage page="not-found">
    <article data-page="not-found">
      <section className="hero navy sub0">
        <h1>We can't find that page.</h1>
        <p className="lead">It may have moved, or the address may be mistyped.</p>
        <div className="cta">
          <Link className="btn white" to="/">Go to the home page</Link>
          <Link className="btn" to="/contact">Book your consultation</Link>
        </div>
      </section>
    </article>
  </SitePage>
);

export default NotFoundPage;
