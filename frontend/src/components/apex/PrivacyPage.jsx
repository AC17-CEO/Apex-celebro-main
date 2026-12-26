import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from './Footer';

const linkCls = 'text-brand-600 font-semibold hover:underline';

const LegalShell = ({ title, updated, children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.hash, location.pathname]);
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="border-b border-black/8">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 select-none">
            <img src="/apex-mark-dark.png" alt="APEX CEREBRO" className="h-[22px] w-auto" />
            <span className="font-display font-bold text-[17px] tracking-tight">APEX <span className="font-medium opacity-70">CEREBRO</span></span>
          </button>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-ink/60 hover:text-brand-600 transition-colors font-medium text-sm">
            <ArrowLeft size={18} /> Back to home
          </button>
        </div>
      </div>
      <div className="container mx-auto px-6 max-w-3xl py-16 flex-grow">
        <h1 className="font-display font-bold text-4xl lg:text-5xl text-ink mb-3">{title}</h1>
        <p className="text-ink/50 mb-12">Last updated: {updated}</p>
        <div className="space-y-8 text-ink/70 leading-relaxed">{children}</div>
      </div>
      <Footer />
    </div>
  );
};

const Section = ({ heading, id, children }) => (
  <section id={id} className={id ? 'scroll-mt-24' : undefined}>
    <h2 className="font-display font-bold text-xl text-ink mb-3">{heading}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

const Sub = ({ heading, children }) => (
  <div className="space-y-3">
    <h3 className="font-display font-bold text-lg text-ink">{heading}</h3>
    {children}
  </div>
);

const PrivacyPage = () => (
  <LegalShell title="Privacy Policy" updated="26/12/2026">
    <p>APEX CEREBRO (“we”, “us”) respects your privacy. This policy explains what we collect through this website, through our marketing and advertising, and how we use it.</p>

    <Section heading="Who we are">
      <p>APEX CEREBRO is the trading name of Apex Cerebro Ltd, a company registered in England and Wales (company number 17145571), registered office 71–75 Shelton Street, London WC2H 9JQ. Apex Cerebro Ltd is the controller of the personal data described in this policy and is registered with the Information Commissioner’s Office (registration number ZC132664). For any privacy question or request, email <a href="mailto:ceo@apexcerebro.co.uk" className={linkCls}>ceo@apexcerebro.co.uk</a> or write to us at our registered office.</p>
    </Section>

    <Section heading="Information we collect">
      <p>When you submit the consultation intake form, we collect the details you provide, such as your business name, website, decision-maker, the tasks you described, estimated hours lost, package interest, email, and phone number. We also collect basic, anonymous usage analytics.</p>
    </Section>

    <Section heading="How we use it">
      <p>We use the information from your intake form to review your request, assess fit, and contact you about a potential engagement or a consultation you have booked. We do not sell your data. How we use data for consultations, marketing and advertising is explained below.</p>
    </Section>

    <Section heading="Consultations">
      <p>We offer two paid consultations, held online by video call: the 45-minute Focused Deep-Dive and the 90-minute Full Review Strategy Session. Our Consultation Terms and Conditions explain how they work.</p>
      <p><strong>What we collect.</strong> Your name, business name, email and phone number, your booking details, your answers to any pre-consultation questions, and confirmation that you agreed to our Consultation Terms. Payments are handled by our payment provider. We receive confirmation of payment but do not see or store your full card details.</p>
      <p><strong>Recording.</strong> We record each consultation (video, audio and screen-share) so we can prepare your written summary accurately and keep a record of what we advised. We remind you at the start of the call. If you would rather not be recorded, tell us before or at the start of the session and we will take written notes instead. Please do not show passwords, bank details or your customers’ personal information on screen. If you do, we delete that part of the recording.</p>
      <p><strong>Transcription and your summary.</strong> We may use a transcription or AI note-taking provider to turn the recording into notes. The provider acts only on our instructions and may not use your recording for its own purposes. Within 3 working days of your session we email you a written summary: an action summary for the 45-minute session, or a prioritised automation plan with a rough cost and time-saving estimate for the 90-minute session.</p>
      <p><strong>Our lawful basis.</strong> Contract, to deliver the consultation you paid for and send your summary. Legitimate interests, to record the session for accuracy and to keep a record of our advice. Legal obligation, to keep payment and accounting records.</p>
      <p><strong>How long we keep it.</strong> We delete recordings and transcripts within 90 days of your session. We keep your written summary and consultation notes for up to 24 months after our last contact, or for the length of any later agreement with us if you become a client. We keep payment and invoice records for 6 years, as UK tax law requires.</p>
      <p><strong>Who can see it.</strong> Only Apex Cerebro and the specialist who runs your session, plus the transcription, video call, email and payment providers we use to deliver it. We do not share your recording or summary with anyone else unless you agree or the law requires it. You can ask for a copy of your recording while we hold it.</p>
    </Section>

    <Section heading="Marketing, outreach and advertising">
      <Sub heading="Contacting businesses about our services">
        <p>We contact businesses that we believe could benefit from our AI automation and consultancy services. We do this by post to businesses of any type, and by email only to limited companies and limited liability partnerships, using business contact details. We do not send unsolicited marketing emails or texts to sole traders, partnerships or individuals in a personal capacity. We may also follow up by business phone call, after checking the number against the Telephone Preference Service (TPS) and Corporate Telephone Preference Service (CTPS).</p>
        <p><strong>What we collect.</strong> The business name, registered or trading address, the name and job title of a director, owner or relevant decision-maker, business email address and business phone number, plus a short note on why we think our services are relevant. We record when we contacted the business and any reply.</p>
        <p><strong>Where we get it.</strong> Companies House, the business’s own website and public social media profiles, LinkedIn, and public business directories.</p>
        <p><strong>Our lawful basis.</strong> Legitimate interests (UK GDPR Article 6(1)(f)). Our interest is telling businesses about services that are relevant to how they operate. We have assessed this and keep a record of that assessment.</p>
        <p><strong>Your right to object.</strong> You can ask us to stop at any time by replying “stop” to any email, emailing <a href="mailto:ceo@apexcerebro.co.uk" className={linkCls}>ceo@apexcerebro.co.uk</a>, or writing to our registered office. We will stop straight away and add your details to our suppression list. Your right to object to direct marketing is absolute.</p>
      </Sub>

      <Sub heading="Advertising on social media and search">
        <p>We advertise on Meta (Facebook and Instagram), LinkedIn, Google and Pinterest. These platforms decide who sees our ads using the data they hold about their own users, under their own privacy policies. You can control the ads you see in each platform’s ad settings.</p>
        <p><strong>Meta Pixel on this website.</strong> With your consent, we use the Meta Pixel on this website. It uses cookies to tell us whether people who saw our ads visited the site or booked a consultation, and to show our ads to people who have visited. It does not load until you accept it in our cookie banner, and you can change your choice at any time through the “Cookie settings” link at the bottom of each page. For data collected through the pixel, we and Meta are joint controllers for the collection and transfer of that data. Meta’s own privacy policy covers what it does with it afterwards.</p>
        <p><strong>Custom and matched audiences.</strong> We may upload a list of business contact details (such as email addresses of people who have contacted us or booked with us) to an ad platform so it can show our ads to matching users, or exclude them. The details are converted into a scrambled code (hashed) before upload, the platform uses them only to find matches, and it deletes them after matching. Our lawful basis is legitimate interests. We never upload anyone who has opted out of our marketing.</p>
        <p><strong>Lead forms.</strong> If you complete a lead form inside an ad (for example on Facebook, Instagram or LinkedIn), the platform passes us the details you enter, usually your name, business name, email, phone number and your answers. We use them to reply to your enquiry and arrange a consultation if you want one. Our lawful basis is taking steps at your request before a possible contract, and legitimate interests for a short follow-up. We will only send you further marketing if you have agreed to it, or if you are a limited company or LLP and have not objected.</p>
        <p><strong>Social media.</strong> If you follow, message or comment on our social media pages, we see the information you make available there and use it to reply to you. The platform is responsible for its own processing, and for some page statistics we and the platform may be joint controllers.</p>
        <p><strong>Who we share it with.</strong> Our email, CRM, printing and postal providers, and the ad platforms named above, only as needed to run our outreach and ads. Some of these providers are based outside the UK, including in the United States. Where that happens, we rely on UK adequacy regulations or the International Data Transfer Agreement or Addendum to protect your data.</p>
        <p><strong>Suppression list.</strong> If you opt out, we keep a minimal record (your name, business name, and the contact details you asked us not to use) on a suppression list for as long as we do marketing, so we never contact you again by mistake. We use it only for that purpose.</p>
        <p><strong>How long we keep marketing data.</strong> We keep prospect details for up to 12 months after our last contact if there is no reply, then delete them. If you reply or book a consultation, we keep your details in line with the rest of this policy. Advertising platforms keep data under their own retention policies.</p>
      </Sub>
    </Section>

    <Section heading="Data retention & security">
      <p>We retain submissions only as long as needed to evaluate and follow up on your inquiry, and we apply reasonable safeguards to protect them. You may request deletion of your data at any time.</p>
    </Section>

    <Section heading="Support portal accounts and tickets">
      <p>If you use our support portal at /support, we store the details you give us when you create an account: your name, email address and, if you add it, your business name. Your password is stored only as a secure one-way hash, so we can’t read it. We also store the tickets you open, including the subject, category, priority, description, your messages with our support team, and any files you attach, so we can help you and keep a record of the conversation.</p>
      <p>We use this information only to provide support. Only you and our support team can see your tickets.</p>
    </Section>

    <Section heading="Visitor counting">
      <p>We count how many people visit our website using our own, privacy-friendly system. It doesn’t use cookies and doesn’t use any third-party analytics service. For each visit we record the page viewed, the date and time, and the country (from our hosting provider’s location data).</p>
      <p>To count unique visitors without identifying you, we create a scrambled code from your IP address, browser type and a secret that changes every day. We don’t store your IP address for visitor counting, and the code can’t be used to follow you from one day to the next. We automatically filter out bots and crawlers. If your browser sends a Do Not Track or Global Privacy Control signal, we don’t count your visit.</p>
    </Section>

    <Section heading="Cookies" id="cookies">
      <p>Our visitor counter does not use cookies. We only set advertising cookies if you click “Accept advertising cookies” in our cookie banner. We store your choice in your browser for up to 6 months, then ask again.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border border-black/10 rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-[#F4F6FB] text-ink">
              <th className="px-3 py-2 font-bold">Name</th>
              <th className="px-3 py-2 font-bold">Provider</th>
              <th className="px-3 py-2 font-bold">Purpose</th>
              <th className="px-3 py-2 font-bold">Expires</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-black/8">
              <td className="px-3 py-2">ac_cookie_consent</td>
              <td className="px-3 py-2">Apex Cerebro (browser storage)</td>
              <td className="px-3 py-2">Remembers your cookie choice. Strictly necessary.</td>
              <td className="px-3 py-2">6 months</td>
            </tr>
            <tr className="border-t border-black/8">
              <td className="px-3 py-2">_fbp</td>
              <td className="px-3 py-2">Meta</td>
              <td className="px-3 py-2">Advertising: measures our Facebook and Instagram ads and shows them to past visitors. Set only with your consent.</td>
              <td className="px-3 py-2">3 months</td>
            </tr>
            <tr className="border-t border-black/8">
              <td className="px-3 py-2">_fbc</td>
              <td className="px-3 py-2">Meta</td>
              <td className="px-3 py-2">Advertising: records that you arrived from one of our Meta ads. Set only with your consent.</td>
              <td className="px-3 py-2">3 months</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>You can change your choice at any time using the “Cookie settings” link at the bottom of every page, or by clearing cookies in your browser.</p>
    </Section>

    <Section heading="Activity logs">
      <p>For security and accountability, our support portal keeps a log of important actions, such as sign-ins, tickets being created or assigned, status changes and account changes. Each entry records the time, who did it, the action, a partly hidden IP address (the last part is removed) and the country.</p>
    </Section>

    <Section heading="How long we keep support data">
      <p>We keep support accounts, tickets and their attachments for as long as your account is active and for up to 24 months after it’s closed or the ticket is resolved, unless you ask us to delete them sooner. Visitor counts are kept for up to 13 months and activity log entries for up to 12 months.</p>
    </Section>

    <Section heading="Your rights">
      <p>Under UK data protection law you can ask to access the personal data we hold about you, correct it, delete it, restrict how we use it, receive a copy in a portable format, and object to how we use it, including at any time to direct marketing. To make a request, email <a href="mailto:ceo@apexcerebro.co.uk" className={linkCls}>ceo@apexcerebro.co.uk</a>. We will reply within one month. You can also complain to the Information Commissioner’s Office (<a href="https://ico.org.uk" className={linkCls}>ico.org.uk</a>, 0303 123 1113), though we would appreciate the chance to put things right first.</p>
    </Section>

    <Section heading="Contact">
      <p>Questions about this policy? Email <a href="mailto:ceo@apexcerebro.co.uk" className={linkCls}>ceo@apexcerebro.co.uk</a>.</p>
    </Section>
  </LegalShell>
);

export default PrivacyPage;
