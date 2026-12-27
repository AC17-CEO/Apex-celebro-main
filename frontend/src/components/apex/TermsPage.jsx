import React from 'react';
import LegalShell from './LegalShell';

const Section = ({ heading, children }) => (
  <section>
    <h2 className="font-display font-bold text-xl text-ink mb-3">{heading}</h2>
    {children}
  </section>
);

const TermsPage = () => (
  <LegalShell title="Terms of Service" updated={new Date().toLocaleDateString()}>
    <p>These terms govern your use of the APEX CEREBRO website. By using this site or submitting the consultation form, you agree to them.</p>
    <Section heading="Consultations & scope">
      <p>Submitting the intake form is a request for review, not a binding engagement. Any project scope, deliverables, and pricing are confirmed in a separate written agreement before work begins.</p>
    </Section>
    <Section heading="Pricing">
      <p>Package prices shown on this site are indicative, fixed-scope starting points. Final pricing is confirmed in your engagement agreement based on the systems and integrations required.</p>
    </Section>
    <Section heading="Use of the site">
      <p>You agree to provide accurate information and not to misuse the site or attempt to disrupt its operation. Content on this site is provided “as is” without warranties of any kind.</p>
    </Section>
    <Section heading="Contact">
      <p>Questions about these terms? Email <a href="mailto:ceo@apexcerebro.co.uk" className="text-brand-600 font-semibold">ceo@apexcerebro.co.uk</a>.</p>
    </Section>
    <p>For paid consultations, see the <a href="/consultation-terms" className="text-brand-600 font-semibold">Apex Cerebro Consultation Terms and Conditions</a>.</p>
  </LegalShell>
);

export default TermsPage;
