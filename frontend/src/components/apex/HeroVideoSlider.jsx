import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AutomationSystemCard, ThreeStageCard } from './HeroShowcaseCards';

const HERO_SLIDES = [
  {
    id: 'intro-video',
    type: 'video',
    title: 'Two kinds of work',
    src: '/about-video.mp4',
    poster: '/about-video-poster.jpg',
    label: 'Every business runs on two kinds of work',
  },
  {
    id: 'automation-system',
    type: 'card',
    title: 'Automation system',
    Card: AutomationSystemCard,
  },
  {
    id: 'three-stage-system',
    type: 'card',
    title: 'How we work',
    Card: ThreeStageCard,
  },
];

const HeroVideoSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: false, skipSnaps: false });
  const videoRef = useRef(null);
  const pointerStart = useRef(null);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const pauseVideo = useCallback(() => {
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
    setPlaying(false);
  }, []);

  const syncActive = useCallback(() => {
    if (!emblaApi) return;
    const index = emblaApi.selectedScrollSnap();
    setActive(index);
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    if (index !== 0) pauseVideo();
  }, [emblaApi, pauseVideo]);

  useEffect(() => {
    if (!emblaApi) return undefined;
    syncActive();
    emblaApi.on('select', syncActive);
    return () => {
      emblaApi.off('select', syncActive);
    };
  }, [emblaApi, pauseVideo, syncActive]);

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

  const onPointerDown = (event) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
    dragged.current = false;
  };

  const onPointerMove = (event) => {
    if (!pointerStart.current) return;
    const dx = Math.abs(event.clientX - pointerStart.current.x);
    const dy = Math.abs(event.clientY - pointerStart.current.y);
    if (dx > 8 || dy > 8) dragged.current = true;
  };

  const togglePlay = async () => {
    if (active !== 0 || dragged.current) return;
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

  const goTo = (index) => {
    if (index !== 0) pauseVideo();
    emblaApi?.scrollTo(index);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      pauseVideo();
      emblaApi?.scrollPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      pauseVideo();
      emblaApi?.scrollNext();
    }
  };

  return (
    <div
      className="w-full max-w-[338px] sm:max-w-[368px] lg:max-w-[388px] xl:max-w-[418px] scroll-mt-28 outline-none"
      id="hero-video"
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="APEX CEREBRO showcase"
      data-testid="hero-video-slider"
    >
      <div className="relative px-11">
        <div className="glossy-border relative mx-auto w-[250px] rounded-[28px] p-[3px] sm:w-[280px] lg:w-[300px] xl:w-[330px]">
          <div className="relative overflow-hidden rounded-[25px] bg-ink">
            <div
              ref={emblaRef}
              className="overflow-hidden"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
            >
              <div className="flex touch-pan-y">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === active;
                  if (slide.type === 'video') {
                    return (
                      <div
                        key={slide.id}
                        className="relative aspect-[9/16] min-w-0 shrink-0 grow-0 basis-full cursor-pointer"
                        onClick={isActive ? togglePlay : undefined}
                        data-testid="hero-slide-1"
                        aria-hidden={!isActive}
                      >
                        <video
                          ref={videoRef}
                          src={slide.src}
                          poster={slide.poster}
                          playsInline
                          preload="metadata"
                          muted={muted}
                          className="h-full w-full bg-ink object-contain"
                          aria-label={slide.label}
                        />

                        {!started && (
                          <img
                            src={slide.poster}
                            alt=""
                            className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                          />
                        )}

                        {isActive && !playing && (
                          <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/35 via-transparent to-transparent pb-24">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
                              <Play size={26} className="ml-0.5" fill="currentColor" />
                            </span>
                          </div>
                        )}

                        {isActive && (
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent p-3">
                            <button
                              type="button"
                              onClick={seek}
                              className="mb-3 block h-1.5 w-full overflow-hidden rounded-full bg-white/25"
                              aria-label="Seek video"
                            >
                              <span className="block h-full rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
                            </button>
                            <div className="flex items-center justify-between">
                              <button
                                type="button"
                                onClick={(event) => { event.stopPropagation(); togglePlay(); }}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-ink/60 text-white backdrop-blur transition-colors hover:bg-ink/80"
                                aria-label={playing ? 'Pause video' : 'Play video'}
                              >
                                {playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                              </button>
                              <button
                                type="button"
                                onClick={toggleSound}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-ink/60 text-white backdrop-blur transition-colors hover:bg-ink/80"
                                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                              >
                                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  const Card = slide.Card;
                  return (
                    <div
                      key={slide.id}
                      className="relative aspect-[9/16] min-w-0 shrink-0 grow-0 basis-full"
                      data-testid={`hero-slide-${index + 1}`}
                      aria-hidden={!isActive}
                    >
                      <Card />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => { pauseVideo(); emblaApi?.scrollPrev(); }}
          disabled={!canPrev}
          className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink/90 disabled:pointer-events-none disabled:opacity-30"
          aria-label="Previous slide"
          data-testid="hero-video-prev"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          onClick={() => { pauseVideo(); emblaApi?.scrollNext(); }}
          disabled={!canNext}
          className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink/90 disabled:pointer-events-none disabled:opacity-30"
          aria-label="Next slide"
          data-testid="hero-video-next"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              className={`h-2.5 rounded-full transition-all ${index === active ? 'w-6 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/60'}`}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === active ? 'true' : undefined}
              data-testid={`hero-video-dot-${index + 1}`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold tracking-[0.16em] text-white/70" data-testid="hero-video-counter">
          {active + 1} / {HERO_SLIDES.length}
        </span>
      </div>
    </div>
  );
};

export default HeroVideoSlider;
