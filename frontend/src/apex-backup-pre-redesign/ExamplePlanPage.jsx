import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import './examplePlan.css';

const SPEAKERS = [
  ['Consultant', 'C', '#6ea6ff'],
  ['Owner, Brightwarm', 'O', '#ffd65a'],
  ['Office manager', 'M', '#7be0a4'],
];

const KEY_MOMENTS = [
  ['02:10', 'How the business runs', 'Owner', 'Owner, 15 engineers and 2 office staff, covering South London. About 60 enquiries a week. Tools: Gmail, WhatsApp, Google Calendar, Excel, Xero and a website form.'],
  ['14:35', 'Enquiries after hours', 'Owner', 'About 25 enquiries a week arrive after hours. Replies wait until the morning, and about 1 in 5 of those customers books elsewhere.'],
  ['27:50', 'Service reminders', 'Office manager', 'Reminders come from an Excel list and phone calls. They get missed when the team is busy.'],
  ['41:20', 'Job sheets and invoices', 'Office manager', 'Engineers send photos of paper job sheets. Invoices go out 3 to 5 days late, and typing errors cause disputes.'],
  ['55:05', 'Unpaid invoices', 'Owner', 'About £25,000 is usually overdue. Chasing is done by hand when there is time.'],
  ['68:40', 'Agreeing priorities', 'Consultant', 'Start with enquiries, because that is where jobs are lost. The rest can follow as one system.'],
  ['82:15', 'Next steps', 'Consultant', 'Brightwarm to send a sample job sheet and reminder list. Apex Cerebro to send a written scope if they want to go ahead.'],
];

const TIME_BARS = [
  ['Answering enquiries and booking', 12],
  ['Job sheets to invoices', 10],
  ['Service reminders', 8],
  ['Chasing unpaid invoices', 5],
  ['Asking for reviews', 3],
];

const PLAN = [
  ['Instant enquiry reply and booking', 'Every call-back request, WhatsApp and web form gets a reply within minutes, with a link to book a visit into Google Calendar. Details are saved to one customer list.', '10 to 11 hours'],
  ['Service reminders', 'Customers due a service get a text and email with a booking link, 11 months after their last visit.', '6 to 7 hours'],
  ['Job sheet to invoice', 'Engineers fill in a phone form on site. The invoice is created in Xero and sent the same day.', '8 to 9 hours'],
  ['Payment chasing', 'Polite reminders go out at 7, 14 and 21 days. Anything still unpaid is flagged to the owner.', '3 to 4 hours'],
  ['Review requests', 'A review link is sent 2 days after each finished job.', '2 to 3 hours'],
];

const VALUE_BARS = [
  ['Recovered enquiries', 7440],
  ['Repeat services from reminders', 2375],
  ['Office time saved', 2340],
];

const TODOS = [
  ['Send a sample job sheet and the service reminder list, with customer names removed', 'Brightwarm · this week'],
  ['Send a written scope and agreement for Option A or B', 'Apex Cerebro · when Brightwarm confirms'],
  ['Confirm which accounts the automation connects to and who will use it', 'Brightwarm and Apex Cerebro · before the build'],
  ['Add a line to automated replies saying they are automated', 'Apex Cerebro · during the build'],
];

const ExamplePlanPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    const id = 'example-plan-poppins';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div className="bg-white">
      <Navbar />

      <div className="example-plan">
        <p className="example-bar">
          <a href="/" style={{ color: '#fff', textDecoration: 'none' }}>Apex Cerebro</a>
          <span style={{ opacity: 0.55 }}> · </span>
          Example plan
        </p>
        <header>
          <div className="w">
            <span className="tag">Example summary: made-up business, names and figures</span>
            <h1>Full Review Strategy Session: Brightwarm Heating</h1>
            <div className="meta">
              <span><b>Date</b> Tue 12 Jan 2027, 10:00</span>
              <span><b>Length</b> 1h 30m</span>
              <span><b>Type</b> 90-minute strategy session, video call</span>
              <span><b>Template</b> Strategy session</span>
            </div>
            <div className="spk">
              {SPEAKERS.map((s) => (
                <span className="sp" key={s[0]}>
                  <span className="av" style={{ background: s[2] }}>{s[1]}</span>
                  {s[0]}
                </span>
              ))}
            </div>
          </div>
        </header>
        <nav className="example-plan-nav">
          <div className="w">
            <a href="#summary">Summary</a>
            <a href="#moments">Key moments</a>
            <a href="#time">Where the time goes</a>
            <a href="#plan">Plan</a>
            <a href="#cost">Value and investment</a>
            <a href="#todo">To-do</a>
          </div>
        </nav>
        <main className="w">
          <section id="summary">
            <h2><i></i>Summary</h2>
            <p>Brightwarm's office team spends about 38 hours a week on work done by hand. The bigger cost is lost work: about 25 enquiries a week arrive after hours, wait until the next morning, and around 1 in 5 of those customers books elsewhere.</p>
            <p>The recommended first step is an automatic reply and booking link for every enquiry. Service reminders, invoicing, payment chasing and review requests can follow as one connected system.</p>
            <div className="big">
              <div><b>£11k to £13k</b><span>value a month we expect to unlock</span></div>
              <div><b>29 to 34 hrs</b><span>office time freed a week</span></div>
              <div><b>About 3 months</b><span>to pay back the build</span></div>
            </div>
          </section>
          <section id="moments">
            <h2><i></i>Key moments</h2>
            <ul className="km">
              {KEY_MOMENTS.map((k) => (
                <li key={k[0]}>
                  <span className="ts">{k[0]}</span>
                  <div>
                    <h3>{k[1]}</h3>
                    <span className="who">{k[2]}</span>
                    <p>{k[3]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section id="time">
            <h2><i></i>Where the time goes</h2>
            <p className="note" style={{ marginTop: 0 }}>Hours a week, from Brightwarm's own estimates in the session.</p>
            <div className="bars">
              {TIME_BARS.map((b) => (
                <div className="bar" key={b[0]}>
                  <span>{b[0]}</span>
                  <div className="tr"><i style={{ width: `${(b[1] / 12) * 100}%` }}></i></div>
                  <b>{b[1]} h</b>
                </div>
              ))}
            </div>
          </section>
          <section id="plan">
            <h2><i></i>Your plan: what to automate first</h2>
            <div className="plan">
              {PLAN.map((p, i) => (
                <div className="pi" key={p[0]}>
                  <span className="n">{i + 1}</span>
                  <div>
                    <h3>{p[0]}</h3>
                    <p>{p[1]}</p>
                    <div className="sv">Rough time saved: {p[2]} a week</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section id="cost">
            <h2><i></i>Value we expect to unlock</h2>
            <p className="note" style={{ marginTop: 0 }}>Rough monthly estimates for the full system, based on what Brightwarm told us in the session.</p>
            <div className="bars">
              {VALUE_BARS.map((v) => (
                <div className="bar" key={v[0]}>
                  <span>{v[0]}</span>
                  <div className="tr"><i style={{ width: `${(v[1] / 7440) * 100}%` }}></i></div>
                  <b>£{(v[1] / 1000).toFixed(1)}k</b>
                </div>
              ))}
            </div>
            <div className="big">
              <div><b>£11k to £13k</b><span>total value a month</span></div>
              <div><b>£15,000</b><span>cash freed once, as overdue invoices fall from about £25,000 to £10,000</span></div>
            </div>
            <h2 style={{ marginTop: 26 }}><i></i>Your investment</h2>
            <table className="stack">
              <thead>
                <tr><th>Option</th><th>Covers</th><th>Plan</th><th>Investment</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td data-l="Option"><b>A. Start with enquiries</b></td>
                  <td data-l="Covers">Priority 1 only, about £8,000 a month of the value</td>
                  <td data-l="Plan">Simple Automation</td>
                  <td data-l="Investment">£8,000 build + £3,500 a month</td>
                </tr>
                <tr>
                  <td data-l="Option"><b>B. Full system (recommended)</b></td>
                  <td data-l="Covers">Priorities 1 to 5, connected</td>
                  <td data-l="Plan">Multi-System Solution</td>
                  <td data-l="Investment">£15,000 build + £7,000 a month</td>
                </tr>
              </tbody>
            </table>
            <p className="note">On Option B, the expected value is about £5,000 a month more than the retainer, so the build would pay for itself in about 3 months. The retainer covers a dedicated developer who monitors, fixes and updates the system. Software subscriptions such as Zapier are paid separately. A fixed price is agreed in writing before any work starts.</p>
            <p className="note">How we estimated: recovering half of the after-hours enquiries now lost (about 2 installs at £3,000 and 8 repairs at £180 a month); about 25 more services a month at £95 from reminders; 30 office hours a week saved at £18 an hour. Review requests aren't counted. These are estimates, not a quote or a guarantee.</p>
          </section>
          <section id="todo">
            <h2><i></i>To-do</h2>
            <ul className="todo">
              {TODOS.map((d, i) => (
                <li key={d[0]}>
                  <input type="checkbox" id={`t${i}`} aria-label={d[0]} />
                  <label htmlFor={`t${i}`}>{d[0]}<small>{d[1]}</small></label>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      <section className="bg-white px-4 sm:px-6 py-16 lg:py-24" data-testid="example-plan-cta">
        <div className="container mx-auto">
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-8 py-14 lg:p-20 text-center">
            <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-600/20 blur-[130px] pointer-events-none"></div>
            <div className="absolute inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            <div className="relative z-10">
              <h2 className="font-display font-bold text-white text-3xl lg:text-5xl leading-tight max-w-3xl mx-auto">Want a plan like this for your business?</h2>
              <p className="text-white/65 text-lg mt-6 max-w-xl mx-auto leading-relaxed">Book a consultation and we'll email you your own written plan within 3 working days.</p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/contact?session=90"
                  data-calendly-booking=""
                  data-calendly-url="https://calendly.com/ceo-apexcerebro/full-review"
                  data-booking-name="Full Review Strategy Session"
                  data-booking-value="250"
                  className="group inline-flex items-center gap-3 bg-brand-600 text-white rounded-full pl-8 pr-2 py-2 font-bold text-base glossy-border feature-card overflow-hidden hover:bg-brand-700 transition-all duration-300 no-underline"
                  data-testid="example-plan-book-90"
                >
                  Book the 90-minute Strategy Session
                  <span className="w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={19} />
                  </span>
                </a>
                <a
                  href="/contact?session=45"
                  data-calendly-booking=""
                  data-calendly-url="https://calendly.com/ceo-apexcerebro/focused-deep-dive"
                  data-booking-name="Focused Deep-Dive"
                  data-booking-value="120"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold text-[15px] border border-white/35 text-white hover:bg-white/12 transition-all duration-300 no-underline"
                  data-testid="example-plan-book-45"
                >
                  Book the 45-minute Deep-Dive
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="example-plan">
        <p className="example-note">Example only: a made-up business. Estimates depend on enquiry volumes and how the team uses the system. Results are not guaranteed.</p>
      </div>

      <Footer />
    </div>
  );
};

export default ExamplePlanPage;
