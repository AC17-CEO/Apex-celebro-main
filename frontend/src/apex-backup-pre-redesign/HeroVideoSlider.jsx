import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AutomationSystemCard, ThreeStageCard } from './HeroShowcaseCards';

const HERO_SLIDES = [
  {
    id: 'intro-video',
    type: 'video',
    title: 'Two kinds of work',
    src: '/about-video-square.mp4',
    poster: '/about-video-poster-square.jpg',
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

const frostedCircle =
  'flex items-center justify-center rounded-full border border-white/20 bg-black/35 text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors hover:bg-black/50';

const HeroVideoSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    skipSnaps: false,
    duration: 32,
  });
  const videoRef = useRef(null);
  const pointerStart = useRef(null);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const chromeTimer = useRef(null);

  const pauseVideo = useCallback(() => {
    const video = videoRef.current;
    if (video && !video.paused) video.pause();
    setPlaying(false);
    setChromeVisible(true);
  }, []);

  const revealChrome = useCallback(() => {
    setChromeVisible(true);
    if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
    const video = videoRef.current;
    if (video && !video.paused && !video.ended) {
      chromeTimer.current = window.setTimeout(() => setChromeVisible(false), 2200);
    }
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
  }, [emblaApi, syncActive]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const onPlay = () => {
      setPlaying(true);
      setChromeVisible(true);
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
      chromeTimer.current = window.setTimeout(() => setChromeVisible(false), 2200);
    };
    const onPause = () => {
      setPlaying(false);
      setChromeVisible(true);
    };
    const onEnded = () => {
      setPlaying(false);
      setChromeVisible(true);
      video.currentTime = 0;
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);
    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
      if (chromeTimer.current) window.clearTimeout(chromeTimer.current);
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
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) video.volume = 1;
    setMuted(nextMuted);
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
    } else if (event.key === ' ' || event.key === 'Enter') {
      if (active !== 0) return;
      event.preventDefault();
      togglePlay();
    }
  };

  return (
    <div
      className="group/showcase w-full max-w-[372px] scroll-mt-28 outline-none sm:max-w-[436px] lg:max-w-[532px] xl:max-w-[572px]"
      id="hero-video"
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="APEX CEREBRO showcase"
      data-testid="hero-video-slider"
    >
      <div className="relative px-12">
        <div className="glossy-border relative mx-auto aspect-square w-[min(100%,292px)] rounded-[28px] p-[2px] sm:w-[340px] lg:w-[428px] xl:w-[468px]">
          <div className="relative h-full overflow-hidden rounded-[26px] bg-[#030d3a]">
            <div
              ref={emblaRef}
              className="h-full overflow-hidden"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
            >
              <div className="flex h-full touch-pan-y">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === active;
                  if (slide.type === 'video') {
                    return (
                      <div
                        key={slide.id}
                        className="relative h-full min-h-0 min-w-0 shrink-0 grow-0 basis-full cursor-pointer overflow-hidden"
                        onClick={isActive ? togglePlay : undefined}
                        onMouseMove={isActive ? revealChrome : undefined}
                        onPointerMove={isActive ? revealChrome : undefined}
                        onPointerDown={isActive ? revealChrome : undefined}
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
                          className="absolute inset-0 h-full w-full object-cover"
                          aria-label={slide.label}
                        />

                        {isActive && (
                          <>
                            <div
                              className={`absolute inset-0 z-20 transition-opacity duration-300 ${chromeVisible || !playing ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                              onMouseEnter={revealChrome}
                              onFocusCapture={revealChrome}
                            >
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  togglePlay();
                                }}
                                className={`absolute bottom-3.5 left-3.5 h-9 w-9 sm:bottom-4 sm:left-4 sm:h-10 sm:w-10 ${frostedCircle}`}
                                aria-label={playing ? 'Pause video' : 'Play video'}
                                data-testid="hero-video-card-play"
                              >
                                {playing ? <Pause size={15} /> : <Play size={15} className="ml-0.5" fill="currentColor" />}
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={toggleSound}
                              className={`absolute bottom-3.5 right-3.5 z-30 h-9 w-9 sm:bottom-4 sm:right-4 sm:h-10 sm:w-10 ${frostedCircle}`}
                              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                              data-testid="hero-video-sound"
                            >
                              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            </button>
                          </>
                        )}
                      </div>
                    );
                  }

                  const Card = slide.Card;
                  return (
                    <div
                      key={slide.id}
                      className="relative h-full min-h-0 min-w-0 shrink-0 grow-0 basis-full overflow-hidden"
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
          className={`absolute left-0 top-1/2 z-10 h-8 w-8 -translate-y-1/2 sm:h-9 sm:w-9 ${frostedCircle} ${canPrev ? 'opacity-80 md:opacity-0 md:group-hover/showcase:opacity-100 md:group-focus-within/showcase:opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-label="Previous slide"
          data-testid="hero-video-prev"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => { pauseVideo(); emblaApi?.scrollNext(); }}
          disabled={!canNext}
          className={`absolute right-0 top-1/2 z-10 h-8 w-8 -translate-y-1/2 sm:h-9 sm:w-9 ${frostedCircle} ${canNext ? 'opacity-80 md:opacity-0 md:group-hover/showcase:opacity-100 md:group-focus-within/showcase:opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-label="Next slide"
          data-testid="hero-video-next"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-4 flex h-9 items-center justify-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className={`h-8 w-8 ${frostedCircle} ${active === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-label={playing ? 'Pause video' : 'Play video'}
          aria-hidden={active !== 0}
          tabIndex={active === 0 ? 0 : -1}
          data-testid="hero-video-play"
        >
          {playing ? <Pause size={14} /> : <Play size={14} className="ml-0.5" fill="currentColor" />}
        </button>
        <div
          className="flex h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 backdrop-blur-md"
          role="tablist"
          aria-label="Choose a slide"
        >
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${index === active ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'}`}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === active ? 'true' : undefined}
              data-testid={`hero-video-dot-${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroVideoSlider;
