import React, { useRef, useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { BOOKING_SESSIONS } from './bookingSessions';

const sessions = [
  {
    name: 'Focused Deep-Dive',
    length: '45 minutes',
    price: '£120',
    session: BOOKING_SESSIONS[45],
    gets: 'One task looked at in detail, live screen-share, written action summary within 3 working days',
    cta: 'Book my 45-minute session',
  },
  {
    name: 'Full Review Strategy Session',
    length: '90 minutes',
    price: '£250',
    session: BOOKING_SESSIONS[90],
    gets: 'Full review of your processes, prioritised automation plan, value and investment estimate, written plan within 3 working days',
    cta: 'Book my 90-minute session',
  },
];

const plans = [
  {
    name: 'Simple Automation', price: '£8,000', cadence: 'One-Time Build', retainer: '£3,500', bestFor: 'One core workflow, up to 3 apps',
    tagline: 'Automate one core workflow end-to-end.',
    features: ['Single workflow automation (Make / Zapier / n8n)', 'Up to 3 app integrations', 'Dedicated automation engineer', 'Live walkthrough before launch', 'Full documentation + video handover', 'Monthly retainer support included'],
  },
  {
    name: 'Multi-System Solution', price: '£15,000', cadence: 'One-Time Build', retainer: '£7,000', bestFor: 'Several connected workflows, AI agent or chatbot',
    tagline: 'Connect and automate across your whole stack.',
    features: ['Multi-step automation suite', 'Connects all the apps you use', 'AI agent / chatbot included', 'Document intelligence pipeline', 'Dedicated automation engineer', 'Live walkthrough before launch', 'Monthly retainer support included'],
  },
  {
    name: 'Enterprise', price: '£35,000', cadence: 'Scoped Engagement', retainer: '£15,000', bestFor: 'Rollout across departments, with training and a security review',
    tagline: 'Org-wide deployment with dedicated support.',
    features: ['Everything in Multi-System', 'Multi-department rollout', 'Custom AI logic + security review', 'Process audit + automation roadmap', 'Staff training at launch', 'Admin dashboard', 'Role-based access setup', 'GDPR and data-handling pack'],
  },
  {
    name: 'Custom', price: '£50,000', cadence: 'Bespoke Build', retainer: '£35,000', bestFor: 'Bespoke integrations for your exact workflows',
    tagline: 'When your stack needs something bespoke.',
    features: ['Bespoke API integrations for your stack', 'Scoped to your exact workflows', 'Dedicated automation engineer', 'Live walkthrough before launch', 'Monthly retainer with ongoing optimisation'],
  },
];

const Pricing = () => {
  const trackRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const onScroll = () => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + 16;
    setSlide(Math.min(plans.length - 1, Math.round(el.scrollLeft / step)));
  };
  const goTo = (idx) => {
    const el = trackRef.current;
    const card = el?.children[idx];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 24, behavior: 'smooth' });
  };
  const goConsultation = () => {
    document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-ink text-white">
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute -top-40 left-1/3 w-[700px] h-[700px] rounded-full bg-brand-600/15 blur-[150px] pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10 max-w-3xl">
          <span className="text-brand-300 font-bold tracking-[0.18em] text-xs uppercase">Pricing</span>
          <h1 className="font-display font-bold text-white text-4xl lg:text-6xl mt-4 leading-tight">Pricing</h1>
          <p className="text-white/70 text-lg mt-5 leading-relaxed">
            Start with a consultation. Build only if it’s right for you. Every project is scoped and priced in writing before we start.
          </p>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-28 pb-16 lg:pb-24">
        <div className="container mx-auto px-6">
          <h2 className="font-display font-bold text-white text-3xl lg:text-4xl">Step 1: Start with a consultation</h2>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {sessions.map((session) => (
              <div key={session.name} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7" data-testid={`consult-${session.price.replace(/[^0-9]/g, '')}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-white text-xl">{session.name}</h3>
                    <p className="text-white/50 text-sm mt-1">{session.length}</p>
                  </div>
                  <p className="font-display font-bold text-white text-3xl">{session.price}</p>
                </div>
                <p className="text-white/70 mt-4 leading-relaxed">{session.gets}</p>
                <a
                  href={session.session.contactPath}
                  data-calendly-booking=""
                  data-calendly-url={session.session.url}
                  data-booking-name={session.name}
                  data-booking-value={session.price.replace(/[^0-9]/g, '')}
                  className="mt-6 w-full flex items-center justify-center gap-2 rounded-full py-3.5 font-bold text-[15px] no-underline bg-brand-600 hover:bg-brand-700 text-white transition-colors"
                  data-testid={`pricing-booking-cta-${session.price.replace(/[^0-9]/g, '')}`}
                >
                  {session.cta}
                  <ArrowRight size={17} />
                </a>
              </div>
            ))}
          </div>
          <a href="/example-plan" className="inline-flex items-center gap-2 mt-6 text-brand-300 font-bold hover:text-white transition-colors" data-testid="pricing-example-plan">
            See an example plan
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 pb-24 lg:pb-32 relative">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="font-display font-bold text-white text-3xl lg:text-4xl">Step 2: Build and support</h2>
          <p className="text-white/60 text-lg mt-4 max-w-3xl leading-relaxed">
            If you go ahead, each plan is a one-time build plus a monthly retainer. The retainer covers a dedicated developer who monitors, fixes and updates your system.
          </p>
          <p className="text-white/55 mt-3">No hourly billing. Every cost is agreed in writing before we start.</p>

          <div
            ref={trackRef}
            onScroll={onScroll}
            className="no-scrollbar mt-10 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-6 px-6 sm:mx-0 sm:px-0 pt-2 pb-6 sm:pt-0 sm:pb-0"
          >
            {plans.map((p) => (
              <div
                key={p.name}
                className="relative flex flex-col flex-shrink-0 w-[85%] sm:w-auto snap-center rounded-[22px] p-6 lg:p-7 glossy-hover bg-white/[0.04] border border-white/10 hover:shadow-[0_0_45px_rgba(0,0,255,0.28)] transition-all duration-300"
                data-testid={`plan-${p.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
              >
                <h3 className="font-display font-bold text-white text-lg leading-tight min-h-[2.6rem]">{p.name}</h3>
                <div className="mt-3 font-display font-bold text-white text-[2rem] lg:text-[2.1rem] tracking-tight">{p.price}</div>
                <span className="text-white/45 text-sm font-medium mt-1">{p.cadence}</span>
                <span className="mt-3 inline-flex self-start rounded-full bg-brand-600/25 border border-brand-400/30 text-brand-200 text-[13px] font-semibold px-3 py-1">+ {p.retainer} monthly retainer</span>
                <p className="text-white/55 text-sm mt-3">Best for: {p.bestFor}</p>
                <p className="text-white/65 mt-4 leading-relaxed text-[15px]">{p.tagline}</p>

                <ul className="mt-6 space-y-3 flex-grow">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-brand-600/25 text-brand-300 flex items-center justify-center flex-shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-white/80 text-[14px] leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={goConsultation}
                  className="mt-8 w-full flex items-center justify-center gap-2 rounded-full py-3.5 font-bold text-[15px] border border-brand-400/60 text-brand-300 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all duration-300"
                  data-testid={`plan-cta-${p.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                >
                  Book a consultation first
                  <ArrowRight size={17} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex sm:hidden justify-center gap-2.5 mt-2">
            {plans.map((p, idx) => (
              <button key={p.name} onClick={() => goTo(idx)} className={`h-2 rounded-full transition-all duration-300 ${idx === slide ? 'w-8 bg-brand-400' : 'w-2 bg-white/30'}`} aria-label={`Show ${p.name} plan`} />
            ))}
          </div>

          <p className="text-white/60 mt-10 max-w-3xl leading-relaxed">
            Build fees can be paid in full upfront or in stages. Retainers have a 12-month minimum term, with 8% off when you pay annually. All fees, including any for leaving, are set out in your agreement before you sign.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
