import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SitePage from './SitePage';
import { useBooking } from './BookingContext';
import { useCalculator } from './CalculatorContext';
import {
  TASKS, PLANS, CONSENT_QUESTION, YES_BUTTON, NO_BUTTON,
  calcFromValues, parseField, gbp, hrs, basisText, planPayback, copyResultsText, hasOwnFigures,
} from './calculatorMath';
import './calculator.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useRolled(value) {
  const [shown, setShown] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef(0);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const from = fromRef.current;
    cancelAnimationFrame(rafRef.current);
    if (calm || document.hidden || from === value) {
      fromRef.current = value;
      setShown(value);
      return undefined;
    }
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 300));
      const next = p < 1 ? from + (value - from) * (1 - (1 - p) ** 3) : value;
      fromRef.current = next;
      setShown(next);
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return shown;
}

const NumberField = ({ id, value, onChange, prefix, suffix, min = 0, max, placeholder }) => (
  <div className="c-f">
    {prefix ? <span>{prefix}</span> : null}
    <input
      id={`c-${id}`}
      type="number"
      min={min}
      max={max}
      inputMode="decimal"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(id, e.target.value)}
      onInput={(e) => onChange(id, e.target.value)}
    />
    {suffix ? <span>{suffix}</span> : null}
  </div>
);

const SliderField = ({ id, label, value, onChange, hint }) => (
  <div className="c-sl">
    <div>
      <label htmlFor={`c-${id}`}>{label}</label>
      <output id={`c-${id}O`} htmlFor={`c-${id}`}>{parseField(id, value)}%</output>
    </div>
    <input
      id={`c-${id}`}
      type="range"
      min="0"
      max="100"
      value={parseField(id, value)}
      onChange={(e) => onChange(id, e.target.value)}
      onInput={(e) => onChange(id, e.target.value)}
    />
    {hint ? <small>{hint}</small> : null}
  </div>
);

const CalculatorInner = () => {
  const { openSession } = useBooking();
  const {
    mode, values, prev, message, applyExample, startOwn, undo, setField,
  } = useCalculator();
  const last = useMemo(() => calcFromValues(values), [values]);
  const moneyShown = useRolled(last.total);
  const hoursShown = useRolled(last.h);
  const [barOff, setBarOff] = useState(false);
  const [copyLabel, setCopyLabel] = useState('Copy these results');
  const [mailOpen, setMailOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [mailErr, setMailErr] = useState('');
  const [mailDone, setMailDone] = useState('');
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState('');
  const monRef = useRef(null);
  const resRef = useRef(null);
  const dialogRef = useRef(null);
  const emailRef = useRef(null);
  const firstTaskRef = useRef(null);

  const own = hasOwnFigures(mode, values);
  const full = last.full;
  const weeks = Math.round(last.h * 52 / 40);
  const bars = [['Customers won back', last.won], ['Repeat business', last.rep], ['Admin time saved', last.time]];
  const mx = Math.max(1, ...bars.map((x) => x[1]));
  const marginNote = mode === 'example'
    ? 'The example counts sales at full price'
    : full ? 'Add yours to see profit, not sales' : 'Results now show profit, not sales';

  useEffect(() => {
    const el = monRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([entry]) => setBarOff(entry.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const box = dialogRef.current;
    if (!box) return;
    if (mailOpen && !box.open) box.showModal();
    if (!mailOpen && box.open) box.close();
  }, [mailOpen]);

  const openMail = () => {
    setMailDone('');
    setMailErr('');
    setMailOpen(true);
    if (own) setTimeout(() => emailRef.current?.focus(), 0);
  };

  const closeMail = () => setMailOpen(false);

  const copy = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(copyResultsText(values)); } catch { ok = false; }
    setCopyLabel(ok ? 'Copied' : 'Copying is blocked here');
    setTimeout(() => setCopyLabel('Copy these results'), 2200);
  };

  const send = async (consent) => {
    const address = email.trim();
    if (!EMAIL_RE.test(address)) {
      setMailErr('Enter an email address like name@business.co.uk');
      emailRef.current?.focus();
      return;
    }
    setSending(true);
    setMailErr('');
    try {
      const res = await fetch('/api/calculator/email', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: address, consent, numbers: values, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setMailErr(data.error && res.status === 400 ? data.error : '');
        setMailDone('');
        if (!(data.error && res.status === 400)) {
          setMailErr('That didn’t send. Please try again.');
        }
        return;
      }
      setMailDone('Sent. Check your inbox in the next few minutes.');
      setEmail('');
    } catch {
      setMailErr('That didn’t send. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <article data-page="calculator">
        <section className="hero navy sub0">
          <h1>What is manual admin costing your business?</h1>
          <p className="lead">Put in your own numbers to see the money and time that automation could bring back.</p>
        </section>
        <section className="mist">
          <div className="wrap calc">
            <a
              id="c-bar"
              className={barOff ? 'c-off' : undefined}
              href="#c-res"
              onClick={(e) => {
                e.preventDefault();
                resRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
            >
              <span>Money a month<b id="c-bm">{gbp(moneyShown)}</b></span>
              <span>Time a week<b id="c-bh">{hrs(hoursShown)}</b></span>
            </a>
            <div className="c-grid">
              <div>
                <section className="c-card c-tools">
                  <p id="c-msg" role="status">{message}</p>
                  <button type="button" id="c-undo" hidden={!prev} onClick={undo}>Undo</button>
                  <button type="button" id="c-clear" onClick={() => { startOwn(); firstTaskRef.current?.focus({ preventScroll: true }); }}>Start with my numbers</button>
                  <button type="button" id="c-ex" hidden={mode === 'example'} onClick={applyExample}>Show the example</button>
                </section>
                <section className="c-card">
                  <h2>Time spent on admin</h2>
                  <p>Hours a week, added up across everyone who does it.</p>
                  <div id="c-tasks">
                    {TASKS.map(([id, name], i) => (
                      <div className="c-row" key={id}>
                        <label htmlFor={`c-${id}`}>{name}</label>
                        <div className="c-f">
                          <input
                            id={`c-${id}`}
                            ref={i === 0 ? firstTaskRef : undefined}
                            type="number"
                            min="0"
                            inputMode="decimal"
                            value={values[id]}
                            onChange={(e) => setField(id, e.target.value)}
                            onInput={(e) => setField(id, e.target.value)}
                          />
                          <span>hours</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="c-row">
                    <label htmlFor="c-rate">Cost of an hour of that time<small>Wages, or what your own hour is worth</small></label>
                    <NumberField id="rate" value={values.rate} onChange={setField} prefix="£" />
                  </div>
                  <SliderField id="share" label="Share automation could take on" value={values.share} onChange={setField} hint="The example plan frees about 30 of 38 hours." />
                  <div className="c-live" id="c-l1">Frees <b>{hrs(last.h)} a week</b>, worth <b>{gbp(last.time)} a month</b></div>
                </section>
                <section className="c-card">
                  <h2>Customers lost to slow replies</h2>
                  <p>Enquiries that wait because it’s late, or because you’re busy.</p>
                  <div className="c-row">
                    <label htmlFor="c-late">Enquiries that wait for a reply</label>
                    <NumberField id="late" value={values.late} onChange={setField} suffix="a week" />
                  </div>
                  <div className="c-row">
                    <label htmlFor="c-job">Average value of a sale or job</label>
                    <NumberField id="job" value={values.job} onChange={setField} prefix="£" />
                  </div>
                  <SliderField id="lost" label="How many of them go elsewhere" value={values.lost} onChange={setField} />
                  <SliderField id="win" label="How many of those you could win back" value={values.win} onChange={setField} />
                  <div className="c-live" id="c-l2">Adds <b>{gbp(last.won)} a month</b></div>
                </section>
                <section className="c-card">
                  <h2>Repeat business you don’t chase</h2>
                  <p>Past customers who would come back if someone reminded them.</p>
                  <div className="c-row">
                    <label htmlFor="c-rep">Extra repeat bookings</label>
                    <NumberField id="rep" value={values.rep} onChange={setField} suffix="a month" />
                  </div>
                  <div className="c-row">
                    <label htmlFor="c-repv">Average value of each one</label>
                    <NumberField id="repv" value={values.repv} onChange={setField} prefix="£" />
                  </div>
                  <div className="c-live" id="c-l3">Adds <b>{gbp(last.rep)} a month</b></div>
                </section>
                <section className="c-card">
                  <h2>What you keep from each sale</h2>
                  <p>What’s left after materials, labour and other costs of doing the job. It applies to customers won back and repeat business.</p>
                  <div className="c-row">
                    <label htmlFor="c-margin">Your profit margin<small id="c-marginN">{marginNote}</small></label>
                    <NumberField id="margin" value={values.margin} onChange={setField} max={100} placeholder="Add" suffix="%" />
                  </div>
                  <div className="c-live" id="c-l4">Your total is now <b>{gbp(last.total)} a month</b></div>
                </section>
                <section className="c-card">
                  <h2>Money you’re already owed</h2>
                  <p>This is cash you’d get in sooner, so it’s kept out of the monthly total.</p>
                  <div className="c-row">
                    <label htmlFor="c-owed">Usually overdue</label>
                    <NumberField id="owed" value={values.owed} onChange={setField} prefix="£" />
                  </div>
                  <SliderField id="chase" label="Share that reminders could bring in" value={values.chase} onChange={setField} />
                  <div className="c-live" id="c-l5">Brings in <b>{gbp(last.cash)} sooner</b></div>
                </section>
                <details className="c-card" id="c-cmp">
                  <summary>Compare with the cost of a plan</summary>
                  <div className="c-plans" id="c-plans">
                    {PLANS.map((p, i) => {
                      const row = planPayback(p, last, i);
                      return (
                        <div className="c-plan" key={p.n}>
                          <h3>{p.n}</h3>
                          <p>{i ? 'Everything above, connected' : last.one ? `One area only: ${last.area}` : 'One area only'}</p>
                          <dl>
                            <div className="c-m1"><dt>First month total<small>{gbp(p.build)} build + {gbp(p.ret)} retainer</small></dt><dd>{gbp(row.first)}</dd></div>
                            <div className="c-m1"><dt>Second month onwards<small>Retainer only each month, as the build is paid for</small></dt><dd>{gbp(row.later)}</dd></div>
                            <div><dt>Value a month</dt><dd>{gbp(row.v)}</dd></div>
                            <div><dt>Left over a month, after the retainer</dt><dd>{gbp(row.net)}</dd></div>
                          </dl>
                          <p className="c-pay">{row.pay}</p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="c-up">First month total is for a build paid in full upfront. It can also be paid in stages.</p>
                </details>
                <details className="c-card">
                  <summary>How this is worked out</summary>
                  <ul className="c-how">
                    <li>Time: hours a week × the share automated × cost per hour, over 52 weeks a year.</li>
                    <li>Lost customers: waiting enquiries × the share who go elsewhere × the share won back × average value × your profit margin, over 48 weeks a year to allow for quiet weeks.</li>
                    <li>Repeat business: extra bookings a month × average value × your profit margin.</li>
                    <li>If the profit margin is left empty or set to 100%, sales are counted at full price, before your own costs. The example does this, to match the example plan.</li>
                    <li>Money figures are rounded to the nearest £10.</li>
                  </ul>
                </details>
              </div>
              <aside id="c-res" ref={resRef}>
                <h2>Value you could be missing</h2>
                <div className="c-big" id="c-mon" ref={monRef}>{gbp(moneyShown)}</div>
                <p className="c-sub">a month, or <b id="c-yr">{gbp(last.total * 12)}</b> a year</p>
                <p className="c-sub" id="c-basis">{basisText(values)}</p>
                <div className="c-time">
                  <h2>Time you could get back</h2>
                  <div className="c-big" id="c-hrs">{hrs(hoursShown)}</div>
                  <p className="c-sub">a week, or <b id="c-hyr">{hrs(last.h * 52)}</b> a year<span id="c-wk">{weeks > 1 ? `. That’s about ${weeks} full working weeks.` : ''}</span></p>
                </div>
                <div className="c-bars" id="c-bars">
                  {bars.map(([name, v]) => (
                    <section key={name}>
                      <div><span>{name}</span><b>{gbp(v)}</b></div>
                      <i style={{ '--v': `${(v / mx) * 100}%` }} />
                    </section>
                  ))}
                </div>
                <p className="c-cash" id="c-cash" hidden={!last.cash}>{`Plus ${gbp(last.cash)} of overdue invoices paid sooner, once.`}</p>
                <Link className="c-btn" to="/contact">Book your consultation</Link>
                <button type="button" className="c-btn c-ghost" id="c-mailbtn" onClick={openMail}>Email me my results</button>
                <button type="button" className="c-txt" id="c-copy" onClick={copy}>{copyLabel}</button>
                <p className="c-fine">Estimates based on the numbers entered, not a quote or a guarantee.</p>
              </aside>
            </div>
            <dialog
              id="c-mail"
              ref={dialogRef}
              aria-labelledby="c-mailh"
              onClick={(e) => { if (e.target === dialogRef.current) closeMail(); }}
              onClose={closeMail}
            >
              <button type="button" className="c-x" id="c-mailx" aria-label="Close" onClick={closeMail}>×</button>
              <h3 id="c-mailh">Email me my results</h3>
              <div id="c-mailno" hidden={own}>
                <p>These aren’t your numbers yet. Add your own first, then we can email you the results.</p>
                <button
                  type="button"
                  className="btn"
                  id="c-mailown"
                  onClick={() => {
                    closeMail();
                    if (mode === 'example') startOwn();
                    else firstTaskRef.current?.focus();
                  }}
                >
                  Start with my numbers
                </button>
              </div>
              <form
                id="c-mailform"
                hidden={!own || !!mailDone}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  setMailErr('Choose one of the two buttons below.');
                }}
              >
                <p>We’ll send you your figures: <b id="c-mailsum">{`${gbp(last.total)} a month and ${hrs(last.h)} a week`}</b>.</p>
                <label htmlFor="c-email">Your email address</label>
                <input
                  id="c-email"
                  ref={emailRef}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  aria-describedby="c-mailerr"
                  aria-invalid={mailErr ? 'true' : undefined}
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setMailErr(''); }}
                />
                <label className="c-hp" htmlFor="c-website">Website</label>
                <input className="c-hp" id="c-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                <p className="c-err" id="c-mailerr" role="alert">{mailErr}</p>
                <p className="c-ask" id="c-ask">{CONSENT_QUESTION}</p>
                <button type="button" className="btn" id="c-yes" aria-describedby="c-ask" disabled={sending} onClick={() => send(true)}>{YES_BUTTON}</button>
                <button type="button" className="btn" id="c-no" disabled={sending} onClick={() => send(false)}>{NO_BUTTON}</button>
                <p className="c-note"><a href="https://apexcerebro.co.uk/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a></p>
              </form>
              <p id="c-maildone" role="status">{mailDone}</p>
            </dialog>
          </div>
        </section>
        <section className="closer">
          <div className="close navy">
            <h2>Want to know what to automate first?</h2>
            <p className="lead">Book a consultation. We’ll look at how your business runs and email you a written summary within 3 working days.</p>
            <div className="cta">
              <button type="button" className="btn white" data-testid="calculator-book-90" onClick={() => openSession(90)}>Book the 90-minute Strategy Session</button>
              <button type="button" className="btn line" data-testid="calculator-book-45" onClick={() => openSession(45)}>Book the 45-minute Deep-Dive</button>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

const CalculatorPage = () => (
  <SitePage page="calculator">
    <CalculatorInner />
  </SitePage>
);

export default CalculatorPage;
