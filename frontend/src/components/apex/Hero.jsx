import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeroVideoSlider from './HeroVideoSlider';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="brand-gradient relative overflow-hidden" data-testid="hero-section">
      <div className="absolute inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '44px 44px' }}></div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-14">
          <div className="text-center lg:text-left lg:flex-1 lg:max-w-xl xl:max-w-2xl">
            <h1 className="font-display font-bold text-white leading-[1.04] tracking-tight text-[2.35rem] sm:text-5xl lg:text-[3.15rem] xl:text-[3.55rem] animate-fade-up" data-testid="hero-headline">
              Stop losing hours to admin. We automate it for you.
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mt-6 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Emails, enquiries, paperwork and data entry, handled by simple AI automations built around the tools you already use.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-10">
              <a href="/contact?session=45" data-calendly-booking="" data-calendly-url="https://calendly.com/ceo-apexcerebro/focused-deep-dive" data-booking-name="Focused Deep-Dive" data-booking-value="120" className="group flex items-center gap-3 bg-white text-ink rounded-full pl-6 pr-2 py-2 font-bold text-[15px] shadow-[0_10px_34px_rgba(0,0,0,0.25)] hover:shadow-xl transition-all duration-300 no-underline" data-testid="hero-book-btn">
                Book a 45-minute Deep-Dive: £120
                <span className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"><ArrowRight size={18} /></span>
              </a>
              <button onClick={() => navigate('/services')} className="rounded-full bg-white/12 backdrop-blur-md border border-white/35 text-white px-7 py-3.5 font-semibold text-[15px] hover:bg-white/22 transition-all duration-300">
                See what we build
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end shrink-0">
            <HeroVideoSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
