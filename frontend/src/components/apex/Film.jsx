import React, { useEffect, useRef, useState } from 'react';
import { filmSrc, prefersReducedMotion, stillSrc, PHONE_QUERY } from './filmMedia';

const ICONS = {
  pause: 'M9 5v14M15 5v14',
  play: 'M7 4l13 8-13 8z',
  mute: 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6',
  sound: 'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11',
};

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
);

const Film = ({ name, alt, sound = false, light = false, className = '', service = false }) => {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [on, setOn] = useState(false);
  const [stopped, setStopped] = useState(() => prefersReducedMotion());
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(() => stillSrc(name));
  const visibleRef = useRef(false);
  const stoppedRef = useRef(stopped);
  stoppedRef.current = stopped;

  useEffect(() => {
    const el = rootRef.current;
    const video = videoRef.current;
    if (!el || !video) return undefined;

    const calm = prefersReducedMotion();
    if (calm) setStopped(true);

    const applySrc = () => {
      setStill(stillSrc(name));
      const next = filmSrc(name);
      if (video.getAttribute('src') !== next) {
        video.src = next;
        video.load();
      }
    };

    const sync = () => {
      if (!video.getAttribute('src')) return;
      if (visibleRef.current && !stoppedRef.current) video.play().catch(() => {});
      else video.pause();
    };

    const near = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          near.unobserve(el);
          applySrc();
          sync();
        }
      });
    }, { rootMargin: '600px' });

    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        visibleRef.current = entry.isIntersecting;
        sync();
      });
    }, { threshold: 0.4 });

    const onPlaying = () => setOn(true);
    video.addEventListener('playing', onPlaying);
    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    near.observe(el);
    seen.observe(el);

    const mq = window.matchMedia(PHONE_QUERY);
    const onMq = () => {
      setOn(false);
      applySrc();
      sync();
    };
    mq.addEventListener('change', onMq);

    return () => {
      near.disconnect();
      seen.disconnect();
      video.removeEventListener('playing', onPlaying);
      mq.removeEventListener('change', onMq);
      video.pause();
    };
  }, [name]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    if (visibleRef.current && !stopped) video.play().catch(() => {});
    else video.pause();
  }, [muted, stopped]);

  const togglePlay = () => setStopped((v) => !v);
  const toggleSound = () => {
    setMuted((v) => {
      const next = !v;
      if (!next) setStopped(false);
      return next;
    });
  };

  return (
    <div
      ref={rootRef}
      className={`film${service ? ' sq svc' : ''}${light ? ' light' : ''}${on ? ' on' : ''} ${className}`.trim()}
      data-film={name}
    >
      <img src={still} alt={alt} />
      <video ref={videoRef} muted playsInline preload="none" aria-hidden="true" />
      <div className="fc">
        {sound && (
          <button type="button" className="sn" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={toggleSound} data-testid="hero-video-sound">
            <Icon d={muted ? ICONS.mute : ICONS.sound} />
          </button>
        )}
        <button type="button" className="pl" aria-label={stopped ? 'Play film' : 'Pause film'} onClick={togglePlay}>
          <Icon d={stopped ? ICONS.play : ICONS.pause} />
        </button>
      </div>
    </div>
  );
};

export default Film;
