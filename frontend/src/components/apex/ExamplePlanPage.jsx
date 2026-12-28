import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SitePage from './SitePage';

const KEY_MOMENTS = [
  ['02:10', 'How the business runs', 'Owner', 'Owner, 15 engineers and 2 office staff, covering South London. About 60 enquiries a week. Tools: Gmail, WhatsApp, Google Calendar, Excel, Xero and a website form.', '2.41%'],
  ['14:35', 'Enquiries after hours', 'Owner', 'About 25 enquiries a week arrive after hours. Replies wait until the morning, and about 1 in 5 of those customers books elsewhere.', '16.20%'],
  ['27:50', 'Service reminders', 'Office manager', 'Reminders come from an Excel list and phone calls. They get missed when the team is busy.', '30.93%'],
  ['41:20', 'Job sheets and invoices', 'Office manager', 'Engineers send photos of paper job sheets. Invoices go out 3 to 5 days late, and typing errors cause disputes.', '45.93%'],
  ['55:05', 'Unpaid invoices', 'Owner', 'About £25,000 is usually overdue. Chasing is done by hand when there is time.', '61.20%'],
  ['68:40', 'Agreeing priorities', 'Consultant', 'Start with enquiries, because that is where jobs are lost. The rest can follow as one system.', '76.30%'],
  ['82:15', 'Next steps', 'Consultant', 'Brightwarm to send a sample job sheet and reminder list. Apex Cerebro to send a written scope if they want to go ahead.', '91.39%'],
];

const JUMPS = [
  ['summary', 'Summary'],
  ['moments', 'Key moments'],
  ['time', 'Where the time goes'],
  ['todo-first', 'Plan'],
  ['value', 'Value and investment'],
  ['todo', 'To-do'],
];

const ExamplePlanInner = () => {
  const [section, setSection] = useState(0);
  const [moment, setMoment] = useState(0);
  const kmRef = useRef(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ids = JUMPS.map(([id]) => document.getElementById(`ep-${id}`));
    const mark = () => {
      let n = 0;
      ids.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) n = i; });
      setSection(n);
    };
    window.addEventListener('scroll', mark, { passive: true });
    mark();
    return () => window.removeEventListener('scroll', mark);
  }, []);

  const jump = (id, i) => {
    const el = document.getElementById(`ep-${id}`);
    if (!el) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 104, behavior: calm ? 'auto' : 'smooth' });
    setSection(i);
  };

  const goMoment = (n) => {
    setMoment(n);
    const km = kmRef.current;
    const card = km?.children[n];
    if (!km || !card) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    km.scrollTo({
      left: card.offsetLeft - km.offsetLeft - (km.clientWidth - card.offsetWidth) / 2,
      behavior: calm ? 'auto' : 'smooth',
    });
  };

  return (
    <article data-page="example-plan" className="ep">
      <section className="hero navy sub0">
        <p className="pill">Example summary: made-up business, names and figures</p>
        <h1>Full Review Strategy Session: Brightwarm Heating</h1>
        <dl className="meta">
          <div><dt>Date</dt><dd>Tue 12 Jan 2027, 10:00</dd></div>
          <div><dt>Length</dt><dd>1h 30m</dd></div>
          <div><dt>Type</dt><dd>90-minute strategy session, video call</dd></div>
          <div><dt>Template</dt><dd>Strategy session</dd></div>
        </dl>
        <ul className="who" aria-label="In the session">
          <li><i>C</i>Consultant</li>
          <li><i>O</i>Owner, Brightwarm</li>
          <li><i>M</i>Office manager</li>
        </ul>
      </section>
      <nav className="epnav" aria-label="In this plan">
        <div>
          {JUMPS.map(([id, label], i) => (
            <button type="button" key={id} data-jump={id} className={section === i ? 'on' : ''} onClick={() => jump(id, i)}>{label}</button>
          ))}
        </div>
      </nav>
      <section className="wrap" id="ep-summary">
        <h2>Summary</h2>
        <p className="lit">Brightwarm’s office team spends about 38 hours a week on work done by hand. The bigger cost is lost work: about 25 enquiries a week arrive after hours, wait until the next morning, and around 1 in 5 of those customers books elsewhere.</p>
        <p className="lead">The recommended first step is an automatic reply and booking link for every enquiry. Service reminders, invoicing, payment chasing and review requests can follow as one connected system.</p>
        <div className="big3">
          <div><b>£11k to £13k</b><p>value a month we expect to unlock</p></div>
          <div><b>29 to 34 hrs</b><p>office time freed a week</p></div>
          <div><b>About 3 months</b><p>to pay back the build</p></div>
        </div>
      </section>
      <section className="mist" id="ep-moments">
        <div className="wrap"><h2>Key moments</h2></div>
        <div className="wrap">
          <div className="scrub" id="scrub">
            {KEY_MOMENTS.map((k, i) => (
              <button type="button" key={k[0]} style={{ left: k[4] }} aria-label={`${k[0]}, ${k[1]}`} className={moment === i ? 'on' : ''} onClick={() => goMoment(i)} />
            ))}
          </div>
        </div>
        <div className="rail small km" id="km" tabIndex={0} aria-label="Key moments" ref={kmRef}>
          {KEY_MOMENTS.map((k, i) => (
            <div key={k[0]} className={moment === i ? 'on' : ''} onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setMoment(i)} onClick={() => goMoment(i)}>
              <b>{k[0]}</b>
              <h3>{k[1]}</h3>
              <p className="by">{k[2]}</p>
              <p>{k[3]}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap" id="ep-time">
        <h2>Where the time goes</h2>
        <p className="lead">Hours a week, from Brightwarm’s own estimates in the session.</p>
        <div className="bars">
          <div><span>Answering enquiries and booking</span><span>12 h</span><i style={{ width: '100.0%' }} /></div>
          <div><span>Job sheets to invoices</span><span>10 h</span><i style={{ width: '83.3%' }} /></div>
          <div><span>Service reminders</span><span>8 h</span><i style={{ width: '66.7%' }} /></div>
          <div><span>Chasing unpaid invoices</span><span>5 h</span><i style={{ width: '41.7%' }} /></div>
          <div><span>Asking for reviews</span><span>3 h</span><i style={{ width: '25.0%' }} /></div>
        </div>
      </section>
      <section className="mist" id="ep-todo-first">
        <div className="wrap">
          <h2>Your plan: what to automate first</h2>
          <ol className="steps">
            <li><em>1</em><div><h3>Instant enquiry reply and booking</h3><p>Every call-back request, WhatsApp and web form gets a reply within minutes, with a link to book a visit into Google Calendar. Details are saved to one customer list.</p></div><p className="save">Rough time saved: <b>10 to 11 hours a week</b></p></li>
            <li><em>2</em><div><h3>Service reminders</h3><p>Customers due a service get a text and email with a booking link, 11 months after their last visit.</p></div><p className="save">Rough time saved: <b>6 to 7 hours a week</b></p></li>
            <li><em>3</em><div><h3>Job sheet to invoice</h3><p>Engineers fill in a phone form on site. The invoice is created in Xero and sent the same day.</p></div><p className="save">Rough time saved: <b>8 to 9 hours a week</b></p></li>
            <li><em>4</em><div><h3>Payment chasing</h3><p>Polite reminders go out at 7, 14 and 21 days. Anything still unpaid is flagged to the owner.</p></div><p className="save">Rough time saved: <b>3 to 4 hours a week</b></p></li>
            <li><em>5</em><div><h3>Review requests</h3><p>A review link is sent 2 days after each finished job.</p></div><p className="save">Rough time saved: <b>2 to 3 hours a week</b></p></li>
          </ol>
        </div>
      </section>
      <section className="navy band" id="ep-value">
        <div className="wrap">
          <h2>Value we expect to unlock</h2>
          <p className="lead">Rough monthly estimates for the full system, based on what Brightwarm told us in the session.</p>
          <div className="bars pale">
            <div><span>Recovered enquiries</span><span>£7.4k</span><i style={{ width: '100.0%' }} /></div>
            <div><span>Repeat services from reminders</span><span>£2.4k</span><i style={{ width: '31.9%' }} /></div>
            <div><span>Office time saved</span><span>£2.3k</span><i style={{ width: '31.5%' }} /></div>
          </div>
          <div className="facts">
            <div><b>£11k to £13k</b><p>total value a month</p></div>
            <div><b>£15,000</b><p>cash freed once, as overdue invoices fall from about £25,000 to £10,000</p></div>
          </div>
        </div>
      </section>
      <section className="wrap" id="ep-invest">
        <h2>Your investment</h2>
        <div className="two">
          <div className="card">
            <h3>A. Start with enquiries</h3>
            <p>Priority 1 only, about £8,000 a month of the value</p>
            <p className="pl">Simple Automation</p>
            <p className="price">£8,000</p>
            <p>build</p>
            <div className="ret"><span>Monthly retainer</span><p><b>£3,500</b> a month</p></div>
          </div>
          <div className="card dark">
            <h3>B. Full system (recommended)</h3>
            <p>Priorities 1 to 5, connected</p>
            <p className="pl">Multi-System Solution</p>
            <p className="price">£15,000</p>
            <p>build</p>
            <div className="ret"><span>Monthly retainer</span><p><b>£7,000</b> a month</p></div>
          </div>
        </div>
        <p className="fine">On Option B, the expected value is about £5,000 a month more than the retainer, so the build would pay for itself in about 3 months. The retainer covers a dedicated developer who monitors, fixes and updates the system. Software subscriptions such as Zapier are paid separately. A fixed price is agreed in writing before any work starts.</p>
        <p className="fine"><b>How we estimated:</b> recovering half of the after-hours enquiries now lost (about 2 installs at £3,000 and 8 repairs at £180 a month); about 25 more services a month at £95 from reminders; 30 office hours a week saved at £18 an hour. Review requests aren’t counted. Sales are counted at full price, before the cost of materials and labour. These are estimates, not a quote or a guarantee.</p>
        <p className="mid"><Link className="link" to="/calculator">Try it with your own numbers</Link></p>
      </section>
      <section className="mist" id="ep-todo">
        <div className="wrap">
          <h2>To-do</h2>
          <div className="todo">
            <label><input type="checkbox" /><span>Send a sample job sheet and the service reminder list, with customer names removed<small>Brightwarm · this week</small></span></label>
            <label><input type="checkbox" /><span>Send a written scope and agreement for Option A or B<small>Apex Cerebro · when Brightwarm confirms</small></span></label>
            <label><input type="checkbox" /><span>Confirm which accounts the automation connects to and who will use it<small>Brightwarm and Apex Cerebro · before the build</small></span></label>
            <label><input type="checkbox" /><span>Add a line to automated replies saying they are automated<small>Apex Cerebro · during the build</small></span></label>
          </div>
        </div>
      </section>
      <section className="closer">
        <div className="close navy">
          <h2>Want a plan like this for your business?</h2>
          <p className="lead">Book a consultation and we’ll email you your own written plan within 3 working days.</p>
          <div className="cta">
            <a className="btn white" href="/contact?session=90" data-testid="example-plan-book-90">Book the 90-minute Strategy Session</a>
            <a className="btn line" href="/contact?session=45" data-testid="example-plan-book-45">Book the 45-minute Deep-Dive</a>
          </div>
        </div>
        <p className="note wrap">Example only: a made-up business. Estimates depend on enquiry volumes and how the team uses the system. Results are not guaranteed.</p>
      </section>
    </article>
  );
};

const ExamplePlanPage = () => (
  <SitePage page="example-plan">
    <ExamplePlanInner />
  </SitePage>
);

export default ExamplePlanPage;
