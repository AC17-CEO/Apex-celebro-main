import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const linkCls = 'text-brand-600 font-semibold hover:underline';

const LegalShell = ({ title, updated, children }) => {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);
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

const Section = ({ heading, children }) => (
  <section>
    <h2 className="font-display font-bold text-xl text-ink mb-3">{heading}</h2>
    <div className="space-y-3">{children}</div>
  </section>
);

const sessions = [
  {
    session: 'Focused Deep-Dive',
    length: '45 minutes',
    fee: '£120',
    includes: 'One task that takes up your time, looked at in detail; live screen-share walkthrough; action summary sent after the call',
  },
  {
    session: 'Full Review Strategy Session',
    length: '90 minutes',
    fee: '£250',
    includes: 'Full review of how you work; prioritised plan of what to automate first; rough cost and time-saving estimate; written summary of your plan sent after the call',
  },
];

const SessionTable = () => (
  <>
    <div className="hidden sm:block overflow-x-auto">
      <table className="w-full text-left text-sm border border-black/10 rounded-xl overflow-hidden">
        <thead>
          <tr className="bg-[#F4F6FB] text-ink">
            <th className="px-3 py-2 font-bold">Session</th>
            <th className="px-3 py-2 font-bold">Length</th>
            <th className="px-3 py-2 font-bold">Fee</th>
            <th className="px-3 py-2 font-bold">What it includes</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((row) => (
            <tr key={row.session} className="border-t border-black/8 align-top">
              <td className="px-3 py-2 font-semibold text-ink">{row.session}</td>
              <td className="px-3 py-2 whitespace-nowrap">{row.length}</td>
              <td className="px-3 py-2 whitespace-nowrap">{row.fee}</td>
              <td className="px-3 py-2">{row.includes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="sm:hidden space-y-4">
      {sessions.map((row) => (
        <div key={row.session} className="rounded-xl border border-black/10 p-4 space-y-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Session</p>
            <p className="font-semibold text-ink">{row.session}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Length</p>
            <p>{row.length}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Fee</p>
            <p>{row.fee}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/50">What it includes</p>
            <p>{row.includes}</p>
          </div>
        </div>
      ))}
    </div>
  </>
);

const ConsultationTermsPage = () => (
  <LegalShell title="Apex Cerebro — Consultation Terms and Conditions" updated="26 December 2026">
    <Section heading="1. About these terms">
      <p>These terms apply to every consultation booked with Apex Cerebro. Please read them before you pay. Once you tick the box on the booking form and pay, you have agreed to them.</p>
      <p><strong>Who we are.</strong> "Apex Cerebro", "we", "us" and "our" mean Apex Cerebro Ltd, a company registered in England and Wales (company number 17145571), registered office 71–75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom. "You" and "your" mean the person or business booking the consultation.</p>
      <p><strong>Business use.</strong> Our consultations are for business owners, about their business. By booking, you confirm that you are booking for business purposes and that you have the authority to agree to these terms for your business.</p>
    </Section>

    <Section heading="2. The consultation">
      <p>We offer two paid consultations. Both are held online by video call, with a live screen-share, and are led by an automation specialist.</p>
      <SessionTable />
      <p>Any cost or time-saving figure we give during or after a consultation is a rough estimate to help you plan. It is not a fixed quote or a promise of results.</p>
      <p><strong>What it does not include:</strong> building, setting up or testing any automation, access to your systems, or ongoing support. These are separate services, quoted and agreed separately.</p>
      <p><strong>Recording.</strong> We record every consultation (video, audio and screen-share) so we can prepare your written summary accurately and keep a record of what we advised. We will remind you at the start of the call. If you would rather not be recorded, tell us before or at the start of the session and we will take written notes instead. This does not change your fee or your summary. Please do not show passwords, bank details or your customers' personal information on screen. If you do, we will delete that part of the recording.</p>
      <p><strong>Your written summary.</strong> Within 3 working days of your session, we will email you a written summary:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>45-minute Focused Deep-Dive:</strong> an action summary for the task we looked at, with the steps we recommend.</li>
        <li><strong>90-minute Full Review Strategy Session:</strong> your prioritised plan of what to automate first, with a rough cost and time-saving estimate.</li>
      </ul>
      <p>We may use a transcription or AI note-taking tool to help prepare the summary. The provider works for us only and may not use your recording for its own purposes. We do not share the recording with anyone else, but you can ask for a copy under your data protection rights (section 12). The summary is yours to use in your business under section 13.</p>
    </Section>

    <Section heading="3. Booking and payment">
      <ul className="list-disc pl-5 space-y-2">
        <li>The consultation fee is <strong>the price of the session you choose (£120 or £250)</strong>, payable in full at the time of booking.</li>
        <li>Your booking is confirmed only when payment has been received and you have received a confirmation email from us.</li>
        <li>Prices are shown in pounds sterling (GBP). The price you see is the price you pay. Any bank, currency conversion or card charges from your provider are your responsibility.</li>
        <li>Paying for a consultation does not commit you to buying any other Apex Cerebro service.</li>
      </ul>
    </Section>

    <Section heading="4. Non-refundable">
      <p><strong>The consultation fee is non-refundable.</strong> When you book, we reserve time for you and prepare for your session, so we cannot refund the fee if you change your mind, no longer need the consultation, or decide not to go ahead with any further service.</p>
      <p>The only exception is set out in section 8: if we cancel and cannot offer you a new time that suits you, we will refund you in full.</p>
    </Section>

    <Section heading="5. Non-transferable">
      <p><strong>Your consultation is non-transferable.</strong> It is booked for you and your business only. This means it cannot be:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Passed, gifted or sold to another person or business</li>
        <li>Exchanged for cash or for credit against any other Apex Cerebro service</li>
        <li>Used for a different business from the one named on your booking form</li>
      </ul>
      <p>You are welcome to bring a business partner or a member of your team to the session, as long as it is about the business named on your booking.</p>
    </Section>

    <Section heading="6. Rescheduling">
      <p>You may reschedule your consultation <strong>once</strong>, as long as you contact us <strong>at least 72 hours</strong> before the start time. The new session must take place within <strong>30 days</strong> of the original date. Requests made with less notice, or a second request to reschedule, are treated as a missed session (section 7).</p>
    </Section>

    <Section heading="7. Lateness and missed sessions">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Running late:</strong> we will wait up to 10 minutes. Your session will still end at its original finish time.</li>
        <li><strong>Missed session:</strong> if you do not join within 10 minutes of the start time, the session is treated as missed. The fee is not refunded and the session cannot be rebooked without a new payment.</li>
        <li><strong>Technical problems</strong> on your side (such as your internet connection or device) do not entitle you to a refund or extra time.</li>
      </ul>
    </Section>

    <Section heading="8. If we need to cancel">
      <p>Occasionally we may need to cancel or move a session, for example because of illness or circumstances outside our control. If this happens, we will tell you as soon as we can and offer you a new date and time. If none of the alternatives work for you, we will refund the fee in full. We are not responsible for any other costs or losses caused by the change.</p>
    </Section>

    <Section heading="9. Your responsibilities">
      <ul className="list-disc pl-5 space-y-2">
        <li>Give us honest, accurate information about your business. Our recommendations depend on it.</li>
        <li>Complete any short pre-consultation questions we send, so we can make the most of your time.</li>
        <li>Join from a quiet place with a stable internet connection.</li>
        <li>Treat our team with courtesy. We may end a session without refund if behaviour is abusive or threatening.</li>
      </ul>
    </Section>

    <Section heading="10. Our recommendations">
      <p>We will give you our honest, professional view based on what you tell us. However:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>We do not guarantee any particular result</strong>, saving, revenue or time saved.</li>
        <li>Our recommendations are about business processes and automation. They are not legal, financial, tax or regulatory advice. Please speak to a qualified adviser on those matters.</li>
        <li>Any decision to act on our recommendations is yours.</li>
      </ul>
    </Section>

    <Section heading="11. Confidentiality">
      <p>We will keep the information you share about your business confidential and use it only to deliver your consultation and any service you later choose to buy from us. We will not share it with anyone else unless you agree or the law requires us to.</p>
      <p>Consultations are recorded as described in section 2. Recordings, transcripts and summaries are covered by this confidentiality promise and are stored securely.</p>
    </Section>

    <Section heading="12. Your personal data">
      <p>We handle your personal data in line with UK data protection law (the UK GDPR and the Data Protection Act 2018). We use it to manage your booking, take payment, deliver and record your consultation, prepare your written summary and contact you about it. We delete consultation recordings and transcripts within 90 days of your session, and keep your summary and booking records as set out in our Privacy Policy. Full details are in our Privacy Policy at <a href="https://apexcerebro.co.uk/privacy" className={linkCls}>apexcerebro.co.uk/privacy</a>.</p>
    </Section>

    <Section heading="13. Our materials">
      <p>Any notes, summaries, frameworks or other materials we share with you remain the property of Apex Cerebro Ltd. You may use them within your own business, but you may not copy, sell, publish or share them with others without our written permission.</p>
    </Section>

    <Section heading="14. Our liability">
      <ul className="list-disc pl-5 space-y-2">
        <li>Nothing in these terms limits our liability for death or personal injury caused by our negligence, for fraud, or for anything else that cannot be limited by law.</li>
        <li>We are not liable for any loss of profit, revenue, business, data or opportunity, or for any indirect loss, arising from the consultation or from how you use our recommendations.</li>
        <li>Otherwise, our total liability to you in connection with a consultation is limited to the fee you paid for it.</li>
      </ul>
    </Section>

    <Section heading="15. General">
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Changes:</strong> we may update these terms from time to time. The version in place when you book is the one that applies to your consultation.</li>
        <li><strong>Whole agreement:</strong> these terms, together with your booking confirmation, are the full agreement between us about the consultation.</li>
        <li><strong>If part is invalid:</strong> if any part of these terms is found to be unenforceable, the rest still applies.</li>
        <li><strong>Law:</strong> these terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction.</li>
        <li><strong>Contact:</strong> questions about these terms can be sent to <a href="mailto:ceo@apexcerebro.co.uk" className={linkCls}>ceo@apexcerebro.co.uk</a>.</li>
      </ul>
    </Section>

    <Section heading="16. Agreement on the booking form">
      <p>Place this tick box, required, just above the payment button:</p>
      <p>☐ I have read and agree to the Apex Cerebro Consultation Terms and Conditions and the Terms of Service, and I have read the Privacy Policy. I understand that my consultation fee is <strong>non-refundable</strong> and that my consultation is <strong>non-transferable. I understand that my session will be recorded to prepare my written summary</strong>, and I confirm I am booking for business purposes.</p>
    </Section>
  </LegalShell>
);

export default ConsultationTermsPage;
