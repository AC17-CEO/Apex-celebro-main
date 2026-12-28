import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from './designData';

const Footer = () => (
  <footer>
    <div className="wrap">
      <p className="tag">Simple AI tools and automations that take repetitive admin off your plate, so you can focus on the work that matters.</p>
      <div className="cols">
        <div>
          <h4>Services</h4>
          <div id="footsvc">
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/support" data-testid="footer-support-link">Support</Link>
        </div>
        <div>
          <h4>Get started</h4>
          <Link to="/contact">Book your consultation</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/calculator">Savings calculator</Link>
          <Link to="/example-plan">Example plan</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/consultation-terms">Consultation Terms</Link>
          <a href="#cookie-settings" data-cookie-settings="">Cookie settings</a>
        </div>
      </div>
      <p className="small">© 2026 Apex Cerebro Ltd. Registered in England and Wales, company no. 17145571. Registered office: 71–75 Shelton Street, London WC2H 9JQ. ICO registration ZC132664.</p>
    </div>
  </footer>
);

export default Footer;
