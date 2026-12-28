import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SitePage from './SitePage';
import Film from './Film';
import IconPath from './IconPath';
import { useBooking } from './BookingContext';
import { SERVICES, TASKS, RUN_STEPS, VS } from './designData';
import { filmSrc, prefersReducedMotion, stillSrc, PHONE_QUERY } from './filmMedia';
import CalculatorTeaser from './CalculatorTeaser';

const TICK = 'M5 12.5 9.5 17 19 7.5';
const T0 = [3, 10.4, 17.8, 25.2, 32.6];

const HomeInner = () => {
  const { openSession } = useBooking();
  const [versus, setVersus] = useState(1);
  const [taskCount, setTaskCount] = useState(0);
  const [shot, setShot] = useState(0);
  const railRef = useRef(null);
  const tasksRef = useRef(null);
  const runRef = useRef(null);
  const runFilmRef = useRef(null);
  const runVideoRef = useRef(null);
  const stepRef = useRef(-1);
  const endRef = useRef(0);

  useEffect(() => {
    const calm = prefersReducedMotion();
    const tasks = tasksRef.current;
    const run = runRef.current;
    const rf = runFilmRef.current;
    const rv = runVideoRef.current;
    if (!tasks || !run || !rf || !rv) return undefined;

    const progress = (el) => {
      const r = el.getBoundingClientRect();
      return Math.max(0, Math.min(1, -r.top / (r.height - window.innerHeight)));
    };

    const hold = () => {
      if (rv.paused) return;
      if (rv.currentTime >= endRef.current) rv.pause();
      else requestAnimationFrame(hold);
    };

    const step = (i) => {
      if (i === stepRef.current) return;
      stepRef.current = i;
      run.querySelectorAll('.steps button').forEach((b, k) => {
        if (k === i) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
      if (rv.readyState < 1) return;
      endRef.current = i < 4 ? T0[i] + 7 : 44.8;
      rv.currentTime = T0[i] + (calm ? 5 : 1.6);
      if (!calm) rv.play().catch(() => {});
      rf.classList.add('on');
    };

    const onScroll = () => {
      const n = Math.min(8, Math.floor(progress(tasks) * 10.5));
      setTaskCount(n);
      tasks.querySelectorAll('.task').forEach((t, i) => t.classList.toggle('done', i < n));
      step(Math.min(4, Math.floor(progress(run) * 5)));
      document.querySelectorAll('.lit').forEach((p) => {
        const r = p.getBoundingClientRect();
        const words = p.children;
        const k = calm ? 1 : (window.innerHeight * 0.86 - r.top) / (r.height + window.innerHeight * 0.34);
        for (let i = 0; i < words.length; i += 1) words[i].classList.toggle('y', i / words.length < k);
      });
    };

    let queued = 0;
    const kick = () => {
      if (!queued) queued = requestAnimationFrame(() => { queued = 0; onScroll(); });
    };

    const loadRun = () => {
      rv.src = filmSrc('run');
      rv.load();
    };
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        near.disconnect();
        loadRun();
      }
    }, { rootMargin: '700px' });
    near.observe(run);

    const onLoaded = () => {
      const k = stepRef.current;
      stepRef.current = -1;
      step(Math.max(0, k));
    };
    rv.addEventListener('loadeddata', onLoaded);
    rv.addEventListener('playing', hold);
    const onTime = () => { if (!rv.paused && rv.currentTime >= endRef.current) rv.pause(); };
    rv.addEventListener('timeupdate', onTime);

    const runVis = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) rv.pause();
      else if (rv.readyState && rv.currentTime < endRef.current && !calm) rv.play().catch(() => {});
    });
    runVis.observe(rf);

    const mq = window.matchMedia(PHONE_QUERY);
    const onMq = () => {
      const img = rf.querySelector('img');
      if (img) img.src = stillSrc('run');
      if (rv.getAttribute('src')) loadRun();
    };
    mq.addEventListener('change', onMq);

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    onScroll();

    return () => {
      near.disconnect();
      runVis.disconnect();
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      mq.removeEventListener('change', onMq);
      rv.removeEventListener('loadeddata', onLoaded);
      rv.removeEventListener('playing', hold);
      rv.removeEventListener('timeupdate', onTime);
      rv.pause();
    };
  }, []);

  const markRail = () => {
    const rail = railRef.current;
    if (!rail) return;
    const shots = [...rail.children];
    const c = rail.scrollLeft + rail.clientWidth / 2;
    const i = shots.reduce((best, el, idx) => (
      Math.abs(el.offsetLeft - rail.offsetLeft + el.offsetWidth / 2 - c)
      < Math.abs(shots[best].offsetLeft - rail.offsetLeft + shots[best].offsetWidth / 2 - c) ? idx : best
    ), 0);
    setShot(i);
  };

  const toShot = (i) => {
    const rail = railRef.current;
    if (!rail) return;
    const shots = [...rail.children];
    const el = shots[Math.max(0, Math.min(5, i))];
    rail.scrollTo({
      left: el.offsetLeft - rail.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const jumpStep = (i) => {
    const run = runRef.current;
    if (!run) return;
    const r = run.getBoundingClientRect();
    const H = run.offsetHeight - window.innerHeight;
    window.scrollTo({ top: window.scrollY + r.top + (H * (i + 0.5)) / 5, behavior: 'instant' });
  };

  const countLabel = taskCount === 8 ? 'Handled. Every one of them.' : taskCount ? `${taskCount} of 8 taken over.` : 'Done by hand, every single day.';

  return (
    <>
      <article data-page="home">
        <section className="hero home">
          <div className="sky">
            <h1>Stop losing hours to admin. We automate it for you.</h1>
            <p className="lead">Emails, enquiries, paperwork and data entry, handled by simple AI automations built around the tools you already use.</p>
            <div className="cta">
              <button type="button" className="btn white" data-testid="hero-book-btn" onClick={() => openSession(45)}>
                Book a 45-minute Deep-Dive: £120
              </button>
              <Link className="link" to="/services">See what we build</Link>
            </div>
          </div>
          <Film
            name="about"
            alt="Short film: every business runs on two kinds of work, and we take over the kind that grinds it down"
            sound
            className="herofilm"
          />
        </section>

        <section className="tasks" id="tasks" ref={tasksRef}>
          <div className="pin">
            <h2>You’re spending hours on work software should handle.</h2>
            <div className="grid" id="taskgrid">
              {TASKS.map((t) => (
                <div className="task" key={t[0]}>
                  <i><IconPath d={t[1]} /><IconPath d={TICK} /></i>
                  {t[0]}
                </div>
              ))}
            </div>
            <p className={`count${taskCount === 8 ? ' all' : ''}`} id="taskcount" aria-live="off">{countLabel}</p>
          </div>
        </section>

        <section className="versus wrap">
          <div className="seg" role="group" aria-label="Compare">
            <button type="button" id="v0" aria-pressed={versus === 0} onClick={() => setVersus(0)}>The manual way</button>
            <button type="button" id="v1" aria-pressed={versus === 1} onClick={() => setVersus(1)}>The Apex Cerebro way</button>
            <span />
          </div>
          <div className="vs" id="vs" aria-live="polite">
            {VS[versus].map((v, i) => (
              <div key={v[0]} style={{ animationDelay: `${i * 60}ms` }}>
                <h3>{v[0]}</h3>
                <p>{v[1]}</p>
              </div>
            ))}
          </div>
        </section>

        <CalculatorTeaser />

        <section className="gallery mist">
          <div className="wrap ghead">
            <h2>Automation for the jobs that eat up your time.</h2>
            <Link className="link" to="/services">See all services</Link>
          </div>
          <div className="rail" id="rail" tabIndex={0} aria-label="Services gallery" ref={railRef} onScroll={markRail} onKeyDown={(e) => {
            const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (d && e.target === railRef.current) { e.preventDefault(); toShot(shot + d); }
          }}>
            {SERVICES.map((s, i) => (
              <div className={`shot${s.light ? ' light' : ''}`} key={s.slug}>
                <div className="t">
                  <b>{s.name}</b>
                  <h3>{s.line}</h3>
                  <p>{s.desc}</p>
                  <Link className="link" to={`/services/${s.slug}`}>Learn more</Link>
                </div>
                <Film name={s.film} alt={`${s.name} film`} service light={s.light} />
              </div>
            ))}
          </div>
          <div className="wrap railnav">
            <div className="dots" id="dots">
              {SERVICES.map((s, i) => (
                <button key={s.slug} type="button" aria-label={s.name} aria-current={i === shot ? 'true' : undefined} onClick={() => toShot(i)} />
              ))}
            </div>
            <div>
              <button type="button" className="rnd" id="gprev" aria-label="Previous" onClick={() => toShot(shot - 1)}>
                <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" className="rnd" id="gnext" aria-label="Next" onClick={() => toShot(shot + 1)}>
                <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
          <p className="wrap note">The films are examples. The names and figures in them are made up.</p>
        </section>

        <section className="run navy" id="run" ref={runRef}>
          <div className="pin">
            <div className="wrap"><h2>One enquiry. Five steps. Nobody typing.</h2></div>
            <div className="crop" id="runfilm" ref={runFilmRef}>
              <img src="/img/run.jpg" alt="" />
              <video ref={runVideoRef} muted playsInline preload="none" aria-label="Example automation run, step by step" />
            </div>
            <div className="steps wrap" id="steps">
              {RUN_STEPS.map((s, i) => (
                <button type="button" key={s[0]} data-n={i + 1} aria-label={`Step ${i + 1}: ${s[0]}. ${s[1]}`} onClick={() => jumpStep(i)}>
                  <span><b>{s[0]}</b>{s[1]}</span>
                </button>
              ))}
            </div>
            <p className="note wrap">Example video. The business, enquiry and figures are made up.</p>
          </div>
        </section>

        <section className="wrap sizes">
          <h2>AI automation for businesses of every size.</h2>
          <div className="bento">
            <Link className="tile navy" to="/services/workflow-automation">
              <h3>Hand off the repetitive jobs.</h3>
              <p>Emails, forms and data entry taken care of, so you can spend your time on the work you actually enjoy.</p>
              <img src="/img/calendar.jpg" alt="A booking dropping into a calendar" loading="lazy" />
            </Link>
            <Link className="tile silver" to="/services/custom-integrations">
              <h3>Your apps, working together.</h3>
              <p>We link the apps you already use so information moves between them on its own. No more copy and paste.</p>
              <img src="/img/6.jpg" alt="A bookings app joined to an accounts app" loading="lazy" />
            </Link>
            <Link className="tile navy wide" to="/services/ai-chatbots-agents">
              <div>
                <h3>Spend less time on admin.</h3>
                <p>Fewer manual steps, fewer mistakes and quicker replies to your customers.</p>
              </div>
              <img src="/img/morning.jpg" alt="A phone at 7:30 am showing a new booking and details saved" loading="lazy" />
            </Link>
          </div>
        </section>

        <section className="mist">
          <div className="wrap">
            <h2>Three stages. One system.</h2>
            <div className="three">
              <div><img src="/img/find.jpg" alt="A laptop showing where the week goes" loading="lazy" /><h3>Consultation</h3><p>Map how your business runs and pinpoint high-impact workflows to automate.</p></div>
              <div><img src="/img/build.jpg" alt="Inbox, calendar, CRM and invoices joined together" loading="lazy" /><h3>Automation build</h3><p>Custom AI systems engineered around your existing tools.</p></div>
              <div><img src="/img/after.jpg" alt="A phone showing a morning alert" loading="lazy" /><h3>Ongoing retainer</h3><p>Monitored, maintained, and expanded as your business grows.</p></div>
            </div>
          </div>
        </section>

        <section className="wrap start">
          <h2>Find your first automation in 45 minutes.</h2>
          <p className="lead">Book a paid consultation. We look at how your business runs, show you what can be automated, and email you a written summary afterwards.</p>
          <div className="two brief">
            <div className="card"><h3>Focused Deep-Dive</h3><p>45 minutes, £120. One task, looked at in detail.</p></div>
            <div className="card"><h3>Full Review Strategy Session</h3><p>90 minutes, £250. Your whole business, and a plan of what to automate first.</p></div>
          </div>
          <div className="cta">
            <Link className="btn" to="/contact">Book your consultation</Link>
            <Link className="link" to="/example-plan">See an example plan</Link>
          </div>
        </section>
      </article>
    </>
  );
};

const Home = () => (
  <SitePage page="home" closer>
    <HomeInner />
  </SitePage>
);

export default Home;
