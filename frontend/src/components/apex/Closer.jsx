import React from 'react';
import { Link } from 'react-router-dom';

const Closer = ({ heading = 'Ready to hand the busywork to AI?' }) => (
  <section className="closer" id="close">
    <div className="close navy">
      <h2>{heading}</h2>
      <p className="lead">Tell us what takes up most of your time. We review every request and reply within one business day, with no obligation.</p>
      <Link className="btn white" to="/contact">Book your consultation</Link>
    </div>
  </section>
);

export default Closer;
