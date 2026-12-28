import React from 'react';
import { Link } from 'react-router-dom';

const Closer = ({ heading = 'Ready to hand the busywork to AI?' }) => (
  <section className="closer" id="close">
    <div className="close navy">
      <h2>{heading}</h2>
      <p className="lead">Show us what takes up your time and get a written summary within 3 working days. Sessions from £120.</p>
      <Link className="btn white" to="/contact">Book your consultation</Link>
    </div>
  </section>
);

export default Closer;
