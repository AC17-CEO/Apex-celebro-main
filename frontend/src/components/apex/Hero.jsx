import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ABOUT_VIDEO = '/about-video.mp4';
const VIDEO_POSTER = '/about-video-poster.jpg';

const Hero = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const onTimeUpdate = () => {
      setProgress(video.duration ? video.currentTime / video.duration : 0);
    };
    const onPlay = () => {
      setPlaying(true);
      setStarted(true);
    };
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setStarted(false);
      setProgress(0);
      video.currentTime = 0;
    };

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);
    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.muted = muted;
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  const toggleSound = (event) => {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const seek = (event) => {
    event.stopPropagation();
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio);
    setStarted(true);
  };

  return (
    <section className="brand-gradient relative overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '44px 44px' }}></div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-14">
          <div className="text-center lg:text-left lg:flex-1 lg:max-w-xl xl:max-w-2xl">
            <h1 className="font-display font-bold text-white leading-[1.04] tracking-tight text-[2.6rem] sm:text-6xl lg:text-[3.6rem] xl:text-[4.15rem] animate-fade-up" data-testid="hero-headline">
              Let AI handle the busywork.
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mt-6 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Whether you work solo or run a large company, we set up simple AI tools and automations that take repetitive tasks off your plate.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-10">
              <button onClick={() => navigate('/contact')} className="group flex items-center gap-3 bg-white text-ink rounded-full pl-7 pr-2 py-2 font-bold text-[15px] shadow-[0_10px_34px_rgba(0,0,0,0.25)] hover:shadow-xl transition-all duration-300" data-testid="hero-book-btn">
                Book a Call
                <span className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"><ArrowRight size={18} /></span>
              </button>
              <button onClick={() => navigate('/services')} className="rounded-full bg-white/12 backdrop-blur-md border border-white/35 text-white px-7 py-3.5 font-semibold text-[15px] hover:bg-white/22 transition-all duration-300">
                See our services
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end shrink-0">
            <div className="glossy-border relative rounded-[28px] p-[3px] w-[280px] sm:w-[310px] lg:w-[300px] xl:w-[330px] scroll-mt-28" id="hero-video">
              <div
                className="relative rounded-[25px] overflow-hidden bg-ink aspect-[9/16] cursor-pointer"
                onClick={togglePlay}
                data-testid="hero-video"
              >
                <video
                  ref={videoRef}
                  src={ABOUT_VIDEO}
                  poster={VIDEO_POSTER}
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-ink"
                  aria-label="APEX CEREBRO introduction video"
                />

                {!started && (
                  <img
                    src={VIDEO_POSTER}
                    alt=""
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                  />
                )}

                {!playing && (
                  <div className="absolute inset-0 flex items-end justify-center pb-24 bg-gradient-to-t from-ink/35 via-transparent to-transparent">
                    <span className="w-16 h-16 rounded-full bg-white text-ink flex items-center justify-center shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
                      <Play size={26} className="ml-0.5" fill="currentColor" />
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent">
                  <button
                    type="button"
                    onClick={seek}
                    className="block w-full h-1.5 rounded-full bg-white/25 mb-3 overflow-hidden"
                    aria-label="Seek video"
                  >
                    <span className="block h-full bg-white rounded-full" style={{ width: `${progress * 100}%` }} />
                  </button>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(event) => { event.stopPropagation(); togglePlay(); }}
                      className="w-10 h-10 rounded-full bg-ink/60 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-ink/80 transition-colors"
                      aria-label={playing ? 'Pause video' : 'Play video'}
                    >
                      {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleSound}
                      className="w-10 h-10 rounded-full bg-ink/60 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-ink/80 transition-colors"
                      aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                    >
                      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
