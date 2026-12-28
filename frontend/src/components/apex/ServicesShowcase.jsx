import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from './designData';
import { filmSrc, prefersReducedMotion } from './filmMedia';

const ICONS = [
  'M5 3h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM7 11v4a2 2 0 0 0 2 2h4M15 13h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z',
  'M12 8V4H8M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM2 14h2M20 14h2M15 13v2M9 13v2',
  'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8',
  'M16 7h6v6M22 7l-8.5 8.5-5-5L2 17',
  'M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3',
  'M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1zM17 21v-2M19 14V6.5a3.5 3.5 0 0 0-7 0v11a3.5 3.5 0 0 1-7 0V10M21 21v-2M3 5V3M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2zM7 5V3',
];

const ServicesShowcase = () => {
  const rootRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (started.current) return undefined;
    started.current = true;

    const stage = root.querySelector('.stage');
    const tabs = root.querySelector('.tabs');
    const info = root.querySelector('.info');
    const view = root.querySelector('.view');
    const cv = root.querySelector('canvas');
    const vid = root.querySelector('video');
    const pp = root.querySelector('.pp');
    const g = cv.getContext('2d');
    const calm = prefersReducedMotion();
    const btn = [...tabs.children];
    let cur = 0;
    let paused = calm;
    let seen = true;
    let film = 0;
    let demo = 0;
    let disposed = false;

    const N = 7500;
    const P = Array.from({ length: N }, () => ({ r: Math.random(), q: Math.random() - 0.5, z: (Math.random() - 0.5) * 0.16, s: 0.9 + Math.random() * 1.3 }));
    let shapes = [];
    let from = null;
    let to = null;
    let t0 = 0;
    let raf = 0;
    let clock = 0;
    let last = 0;

    const sample = (draw) => {
      const n = 440;
      const c = document.createElement('canvas');
      c.width = c.height = n;
      const x = c.getContext('2d', { willReadFrequently: true });
      draw(x, n);
      const d = x.getImageData(0, 0, n, n).data;
      const h = [];
      for (let i = 0; i < n * n; i += 1) if (d[i * 4 + 3] > 120) h.push(i);
      return P.map(() => {
        const i = h[(Math.random() * h.length) | 0] || 0;
        return [(i % n + Math.random()) / n - 0.5, (((i / n) | 0) + Math.random()) / n - 0.5];
      });
    };
    const icon = (d) => sample((x, n) => {
      x.scale(n / 24, n / 24);
      x.lineWidth = 1.7;
      x.lineCap = x.lineJoin = 'round';
      x.stroke(new Path2D(d));
    });
    const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2);
    const pos = (i, p) => {
      const a = from[i];
      const b = to[i];
      const o = P[i];
      const k = ease(Math.min(1, Math.max(0, p * 1.35 - o.r * 0.35)));
      const w = Math.sin(k * Math.PI) * 0.34;
      return [a[0] + (b[0] - a[0]) * k + w * o.q, a[1] + (b[1] - a[1]) * k + w * (o.r - 0.5) * 0.9, k];
    };
    const ready = () => Array.isArray(from) && Array.isArray(to) && from.length === N && to.length === N;
    const wake = () => { if (!raf && seen && !disposed && ready()) raf = requestAnimationFrame(draw); };
    const morph = (i) => {
      if (!shapes.length) return;
      const p = Math.min(1, (clock - t0) / 0.95);
      from = to ? P.map((_, k) => pos(k, p)) : shapes[0];
      to = shapes[i];
      t0 = clock;
      if (calm) from = to;
      wake();
    };
    function draw(now) {
      raf = 0;
      if (disposed || !ready()) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (!paused || clock - t0 < 1.1 || (cur && !film)) clock += dt;
      const w = view.clientWidth;
      if (!w) return;
      const r = Math.min(3, window.devicePixelRatio || 1);
      const W = Math.round(w * r);
      if (cv.width !== W) cv.width = cv.height = W;
      g.clearRect(0, 0, W, W);
      const p = (clock - t0) / 0.95;
      const yaw = calm ? 0 : Math.sin(clock * 0.7) * 0.55;
      const C = Math.cos(yaw);
      const Z = Math.sin(yaw);
      const sc = W * 0.66;
      const col = ['#fff', '#6ea6ff', '#3d4ff9'];
      for (let c = 0; c < 3; c += 1) {
        g.fillStyle = col[c];
        g.globalAlpha = c ? 0.85 : 0.95;
        g.beginPath();
        for (let i = c; i < N; i += 3) {
          const o = P[i];
          const q = pos(i, p);
          const f = 1 / (1 - (o.z * C - q[0] * Z) * 0.5);
          const x = (q[0] * C + o.z * Z) * f;
          const y = q[1] * f;
          const z = o.s * W / 620 * f;
          g.rect(W / 2 + x * sc - z / 2, W / 2 + y * sc - z / 2, z, z);
        }
        g.fill();
      }
      g.globalAlpha = 1;
      if (!cur && !paused && clock - t0 > 2.7) {
        demo = (demo + 1) % 7;
        btn.forEach((b, i) => b.classList.toggle('on', i + 1 === demo));
        morph(demo);
      }
      if (cur && !film && p > 1.35 && vid.readyState > 1 && !vid.seeking) {
        film = 1;
        view.classList.add('film');
        if (!paused) vid.play().catch(() => {});
        setTimeout(() => { if (film && raf) { cancelAnimationFrame(raf); raf = 0; } }, 700);
      }
      wake();
    }

    const load = (i) => filmSrc(String(i));
    const pick = (i, focus) => {
      btn.forEach((b, k) => {
        b.setAttribute('aria-selected', k + 1 === i);
        b.classList.toggle('on', k + 1 === i);
        b.tabIndex = k + 1 === i ? 0 : -1;
      });
      if (focus) btn[i - 1].focus();
      if (cur === i) return;
      cur = i;
      film = 0;
      view.classList.remove('film');
      vid.pause();
      stage.dataset.s = String(i);
      const s = SERVICES[i - 1];
      info.setAttribute('aria-labelledby', `ax${i}`);
      info.classList.remove('in');
      info.innerHTML = `<p>${s.desc}</p><div class="go"><a class="btn" href="/contact">Book your consultation</a><a href="/services/${s.slug}">Learn more</a></div>`;
      void info.offsetWidth;
      info.classList.add('in');
      morph(i);
      vid.src = load(i);
      vid.load();
      vid.addEventListener('loadedmetadata', () => {
        if (cur !== i || disposed) return;
        vid.currentTime = 3;
        if (!paused) vid.play().catch(() => {});
      }, { once: true });
    };

    let wait;
    const enter = [];
    const leave = [];
    const click = [];
    btn.forEach((b, k) => {
      const onEnter = (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(wait); wait = setTimeout(() => pick(k + 1), 110); };
      const onLeave = () => clearTimeout(wait);
      const onClick = () => { clearTimeout(wait); pick(k + 1); };
      b.addEventListener('pointerenter', onEnter);
      b.addEventListener('pointerleave', onLeave);
      b.addEventListener('click', onClick);
      enter.push(onEnter); leave.push(onLeave); click.push(onClick);
    });
    const onKey = (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      pick((((cur || (d > 0 ? 0 : 1)) - 1 + d + 6) % 6) + 1, true);
    };
    tabs.addEventListener('keydown', onKey);

    const ui = () => {
      pp.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paused ? 'M7 4l13 8-13 8z' : 'M9 5v14M15 5v14'}"/></svg>`;
      pp.setAttribute('aria-label', paused ? 'Play' : 'Pause');
    };
    const onPause = () => {
      paused = !paused;
      if (film) {
        if (paused) vid.pause();
        else vid.play().catch(() => {});
      }
      ui();
    };
    pp.addEventListener('click', onPause);
    ui();

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen) { vid.pause(); cancelAnimationFrame(raf); raf = 0; }
      else { if (film && !paused) vid.play().catch(() => {}); if (!film) wake(); }
    }, { threshold: 0.15 });
    io.observe(view);
    const ro = new ResizeObserver(() => {
      stage.style.setProperty('--o', `${view.offsetTop}px`);
      stage.style.setProperty('--h', `${view.offsetHeight}px`);
    });
    ro.observe(stage);

    const m = new Image();
    m.onload = () => {
      if (disposed) return;
      shapes = [sample((x, n) => {
        const h = n * 0.92 * m.height / m.width;
        x.drawImage(m, n * 0.04, (n - h) / 2, n * 0.92, h);
      }), ...ICONS.map(icon)];
      from = to = shapes[cur];
      t0 = clock;
      wake();
    };
    m.src = '/img/mark-white.png';

    return () => {
      disposed = true;
      started.current = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      vid.pause();
      vid.removeAttribute('src');
      tabs.removeEventListener('keydown', onKey);
      pp.removeEventListener('click', onPause);
      btn.forEach((b, k) => {
        b.removeEventListener('pointerenter', enter[k]);
        b.removeEventListener('pointerleave', leave[k]);
        b.removeEventListener('click', click[k]);
      });
    };
  }, []);

  return (
    <section className="ax" aria-label="Our services" ref={rootRef}>
      <div className="stage" data-s="0">
        <div className="side">
          <div className="tabs" role="tablist" aria-label="Choose a service" aria-orientation="vertical">
            {SERVICES.map((s, i) => (
              <button type="button" role="tab" id={`ax${i + 1}`} aria-controls="axinfo" aria-selected="false" tabIndex={i ? -1 : 0} key={s.slug}>
                {s.name}
              </button>
            ))}
          </div>
          <div className="info" id="axinfo" role="tabpanel" aria-live="polite">
            <p>Pick a job you'd love to stop doing by hand, and see what it looks like when we've built it for you.</p>
          </div>
        </div>
        <div className="view">
          <canvas aria-hidden="true" />
          <video muted loop playsInline preload="auto" />
          <div className="ctl"><button type="button" className="pp" aria-label="Pause" /></div>
        </div>
      </div>
      <p className="note">The films are examples. The names and figures in them are made up.</p>
    </section>
  );
};

export default ServicesShowcase;
