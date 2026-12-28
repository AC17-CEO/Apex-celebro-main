import React, { useCallback, useEffect, useState } from 'react';
import { Mail, Clock, ShieldCheck, Sparkles, Video, ArrowRight, CalendarClock } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import IntakeForm from './IntakeForm';
import BookingFunnel from './BookingFunnel';
import ExampleDemoVideo from './ExampleDemoVideo';
import { BOOKING_SESSIONS, getBookingSession, toFunnelSession } from './bookingSessions';

const bookingOptions = [
  {
    icon: Video,
    duration: 'Focused Deep-Dive',
    length: '45 minutes',
    url: BOOKING_SESSIONS[45].url,
    price: '£120',
    tag: '45-minute session',
    desc: 'An automation specialist looks at one task that’s taking up your time and shows you where the quick wins are.',
    features: ['One task, looked at in detail', 'Live screen-share walkthrough', 'Written action summary emailed within 3 working days'],
    cta: 'Book my 45-minute session',
  },
  {
    icon: CalendarClock,
    duration: 'Full Review Strategy Session',
    length: '90 minutes',
    url: BOOKING_SESSIONS[90].url,
    price: '£250',
    tag: '90-minute session',
    desc: 'A full review of how you work, plus a prioritised plan of what to automate first.',
    features: ['Full review of your processes', 'Prioritised automation plan', 'Rough cost and time-saving estimate', 'Written plan emailed within 3 working days'],
    cta: 'Book my 90-minute session',
    examplePlan: true,
  },
];

const ContactPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [funnelSession, setFunnelSession] = useState(null);

  const closeFunnel = useCallback(() => {
    setFunnelSession(null);
    if (searchParams.get('session')) {
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const session = getBookingSession(searchParams.get('session'));
    if (session) setFunnelSession(toFunnelSession(session));
  }, [searchParams]);

  return (
    <div className="bg-white">
      <Navbar />

      <section className="relative bg-ink overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="absolute -top-40 right-1/4 w-[700px] h-[700px] rounded-full bg-brand-600/20 blur-[140px] pointer-events-none"></div>
        <div className="absolute inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)', backgroundSize: '42px 42px' }}></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
            <span className="text-white/85 text-[11px] font-semibold tracking-[0.22em] uppercase">Book Your Consultation</span>
          </div>
          <h1 className="font-display font-bold text-white text-4xl lg:text-6xl leading-tight max-w-3xl mx-auto">Tell us what’s taking up your time.</h1>
          <p className="text-white/65 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Book a paid consultation, or send a question below and we’ll reply within one business day with the session that fits.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6FB] pt-8 lg:pt-12 pb-8 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-brand-600 font-bold tracking-[0.18em] text-xs uppercase">Book a consultation</span>
            <h2 className="font-display font-bold text-ink text-3xl lg:text-4xl mt-3 leading-tight">Pick a paid session</h2>
            <p className="text-ink/60 mt-3 leading-relaxed">Choose the session that fits. Answer six quick questions, then pick a time and pay.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {bookingOptions.map((b) => {
              const I = b.icon;
              return (
                <div
                  key={b.duration}
                  className="relative flex flex-col rounded-[24px] bg-white p-7 lg:p-8 border border-black/8 shadow-[0_20px_50px_rgba(2,16,72,0.06)]"
                  data-testid={`booking-option-${b.price.replace(/[^0-9]/g, '')}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0"><I size={22} /></span>
                    <div className="text-right">
                      <div className="font-display font-bold text-ink text-3xl tracking-tight">{b.price}</div>
                      <span className="text-ink/45 text-xs font-semibold uppercase tracking-wider">{b.tag}</span>
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-ink text-xl mt-5 leading-tight">{b.duration}</h3>
                  <p className="text-ink/50 text-sm mt-1">{b.length}</p>
                  <p className="text-ink/60 text-[15px] leading-relaxed mt-2">{b.desc}</p>
                  <ul className="mt-5 space-y-2.5 flex-grow">
                    {b.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px] text-ink/75">
                        <ShieldCheck size={16} className="text-brand-600 mt-0.5 flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-calendly-booking=""
                    data-booking-name={b.duration}
                    data-booking-value={b.price.replace(/[^0-9]/g, '')}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      setFunnelSession({ title: b.duration, price: b.price, url: b.url });
                    }}
                    className="mt-7 w-full flex items-center justify-center gap-2 rounded-full py-3.5 font-bold text-[15px] no-underline group transition-all duration-300 bg-brand-600 hover:bg-brand-700 text-white"
                    data-testid={`booking-cta-${b.price.replace(/[^0-9]/g, '')}`}
                  >
                    {b.cta}
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1 duration-300" />
                  </a>
                  {b.examplePlan && (
                    <a href="/example-plan" className="mt-4 text-center text-sm font-bold text-brand-600 hover:text-brand-700" data-testid="contact-example-plan">
                      See an example plan
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-center text-ink/60 mt-6" data-testid="paid-session-note">
            Paid, non-refundable sessions. Your written summary is emailed within 3 working days.
          </p>
        </div>
      </section>

      <ExampleDemoVideo />

      <section id="intake-form-section" className="scroll-mt-24 bg-[#F4F6FB] py-16 lg:py-24 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-10 px-6">
          <span className="text-brand-600 font-bold tracking-[0.18em] text-xs uppercase">Ask a question</span>
          <h2 className="font-display font-bold text-ink text-3xl lg:text-4xl mt-3 leading-tight">Not sure which session to book?</h2>
          <p className="text-ink/60 mt-3 leading-relaxed">Tell us a little about your business and we’ll reply within one business day to tell you which session fits best.</p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[28px] border border-black/8 p-8 shadow-[0_20px_50px_rgba(2,16,72,0.06)] sticky top-28">
              <h3 className="font-display font-bold text-ink text-xl mb-6">What happens next</h3>
              <ul className="space-y-5">
                {[
                  { icon: ShieldCheck, t: 'We read your message.', d: 'We look at what you’ve told us.' },
                  { icon: Sparkles, t: 'We recommend a session.', d: 'We reply within one business day with the session that suits you, the 45-minute Deep-Dive or the 90-minute Strategy Session.' },
                  { icon: Clock, t: 'You book when you’re ready.', d: 'No pressure, no obligation.' },
                ].map((x) => {
                  const I = x.icon;
                  return (
                    <li key={x.t} className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0"><I size={19} /></span>
                      <div>
                        <p className="font-bold text-ink text-[15px]">{x.t}</p>
                        <p className="text-ink/60 text-sm leading-relaxed mt-0.5">{x.d}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 pt-6 border-t border-black/8">
                <a href="mailto:ceo@apexcerebro.co.uk" className="flex items-center gap-2.5 text-ink hover:text-brand-600 transition-colors font-medium">
                  <Mail size={18} className="text-brand-600" /> ceo@apexcerebro.co.uk
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <IntakeForm />
          </div>
        </div>
      </section>

      <Footer />
      <BookingFunnel open={!!funnelSession} session={funnelSession} onClose={closeFunnel} />
    </div>
  );
};

export default ContactPage;
