import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SitePage from './SitePage';
import IntakeForm from './IntakeForm';
import BookingFunnel from './BookingFunnel';
import Film from './Film';
import { BOOKING_SESSIONS, getBookingSession, toFunnelSession } from './bookingSessions';

const ContactInner = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [funnelSession, setFunnelSession] = useState(null);

  const closeFunnel = useCallback(() => {
    setFunnelSession(null);
    if (searchParams.get('session')) setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const session = getBookingSession(searchParams.get('session'));
    if (session) setFunnelSession(toFunnelSession(session));
  }, [searchParams]);

  const open = (key) => setFunnelSession(toFunnelSession(BOOKING_SESSIONS[key]));

  return (
    <>
      <article data-page="contact">
        <section className="hero navy sub0">
          <h1>Tell us what’s taking up your time.</h1>
          <p className="lead">Book a paid consultation, or send a question below and we’ll reply within one business day with the session that fits.</p>
        </section>
        <section className="mist">
          <div className="wrap">
            <div className="center">
              <h2>Pick a paid session</h2>
              <p className="lead">Choose the session that fits. Answer six quick questions, then pick a time and pay.</p>
            </div>
            <div className="two" id="sessions">
              <div className="card white" data-testid="booking-option-120">
                <div className="top"><h3>Focused Deep-Dive</h3><b>£120</b></div>
                <p>45 minutes</p>
                <p>An automation specialist looks at one task that’s taking up your time and shows you where the quick wins are.</p>
                <ul>
                  <li>One task, looked at in detail</li>
                  <li>Live screen-share walkthrough</li>
                  <li>Written action summary emailed within 3 working days</li>
                </ul>
                <button type="button" className="btn" data-testid="booking-cta-120" onClick={() => open(45)}>Book my 45-minute session</button>
              </div>
              <div className="card white" data-testid="booking-option-250">
                <div className="top"><h3>Full Review Strategy Session</h3><b>£250</b></div>
                <p>90 minutes</p>
                <p>A full review of how you work, plus a prioritised plan of what to automate first.</p>
                <ul>
                  <li>Full review of your processes</li>
                  <li>Prioritised automation plan</li>
                  <li>Rough cost and time-saving estimate</li>
                  <li>Written plan emailed within 3 working days</li>
                </ul>
                <button type="button" className="btn" data-testid="booking-cta-250" onClick={() => open(90)}>Book my 90-minute session</button>
                <Link className="link" to="/example-plan" data-testid="contact-example-plan">See an example plan</Link>
              </div>
            </div>
            <p className="note mid" data-testid="paid-session-note">Paid, non-refundable sessions. Your written summary is emailed within 3 working days.</p>
          </div>
        </section>
        <section>
          <div className="wrap center">
            <h2>See an example automation run.</h2>
            <p className="lead">Example only. This 45-second demo follows a made-up 9:47pm enquiry through five steps: the form, an instant reply, a booking, saved details and a morning alert. The captions carry the story with the sound off.</p>
          </div>
          <div className="wrap">
            <Film name="run" alt="Example automation run" className="wide navy" />
            <p className="note mid">Example video. The business, enquiry and figures are made up.</p>
          </div>
        </section>
        <section className="mist">
          <div className="wrap">
            <div className="center">
              <h2>Not sure which session to book?</h2>
              <p className="lead">Tell us a little about your business and we’ll reply within one business day to tell you which session fits best.</p>
            </div>
            <div className="ask">
              <div className="card white">
                <h3>What happens next</h3>
                <h4>We read your message.</h4>
                <p>We look at what you’ve told us.</p>
                <h4>We recommend a session.</h4>
                <p>We reply within one business day with the session that suits you, the 45-minute Deep-Dive or the 90-minute Strategy Session.</p>
                <h4>You book when you’re ready.</h4>
                <p>No pressure, no obligation.</p>
                <h4>ceo@apexcerebro.co.uk</h4>
              </div>
              <IntakeForm />
            </div>
          </div>
        </section>
      </article>
      <BookingFunnel open={!!funnelSession} session={funnelSession} onClose={closeFunnel} />
    </>
  );
};

const ContactPage = () => (
  <SitePage page="contact">
    <ContactInner />
  </SitePage>
);

export default ContactPage;
