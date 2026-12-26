import React, { useEffect, useRef } from 'react';

const ExampleDemoVideo = ({ tone = 'light' }) => {
  const videoRef = useRef(null);
  const dark = tone === 'dark';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const play = video.play();
    if (play && typeof play.catch === 'function') play.catch(() => {});
  }, []);

  return (
    <section className={dark ? 'bg-ink py-16 lg:py-20' : 'bg-white py-16 lg:py-24'} data-testid="example-demo-video">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${dark ? 'border-white/20 text-brand-300' : 'border-brand-600/20 text-brand-600'}`}>
            Example
          </span>
          <h2 className={`font-display font-bold text-3xl lg:text-4xl mt-4 leading-tight ${dark ? 'text-white' : 'text-ink'}`}>
            See an example automation run.
          </h2>
          <p className={`mt-4 leading-relaxed ${dark ? 'text-white/65' : 'text-ink/65'}`}>
            Example only. This 53-second demo follows a made-up 9:47pm enquiry through five steps: the form, an instant reply, a booking, saved details and a morning alert. The captions carry the story with the sound off.
          </p>
        </div>
        <div className="max-w-4xl mx-auto overflow-hidden rounded-[24px] border border-black/8 shadow-[0_24px_60px_rgba(2,16,72,0.12)] bg-ink">
          <video
            ref={videoRef}
            src="/example-automation-demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="block w-full h-auto"
            aria-label="Example automation demo. Made-up enquiry, not a client result."
            data-testid="example-demo-video-player"
          />
        </div>
        <p className={`mt-4 text-center text-sm ${dark ? 'text-white/45' : 'text-ink/45'}`}>
          Example video. The business, enquiry and figures are made up.
        </p>
      </div>
    </section>
  );
};

export default ExampleDemoVideo;
