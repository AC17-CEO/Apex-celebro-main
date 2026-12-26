import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StartHere = () => {
  const navigate = useNavigate();

  return (
    <section id="start-here" className="scroll-mt-24 bg-[#F4F6FB] py-20 lg:py-28" data-testid="start-here">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-brand-600 font-bold tracking-[0.18em] text-xs uppercase">Start here</span>
          <h2 className="font-display font-bold text-ink text-4xl lg:text-5xl mt-4 leading-tight">
            Find your first automation in 45 minutes.
          </h2>
          <p className="text-ink/65 text-lg mt-5 leading-relaxed">
            Book a paid consultation. We look at how your business runs, show you what can be automated, and email you a written summary afterwards.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="rounded-[24px] bg-white border border-black/8 p-7 shadow-[0_16px_40px_rgba(2,16,72,0.06)]">
            <p className="font-display font-bold text-ink text-xl">Focused Deep-Dive</p>
            <p className="text-ink/65 mt-2 leading-relaxed">45 minutes, £120. One task, looked at in detail.</p>
          </div>
          <div className="rounded-[24px] bg-white border border-black/8 p-7 shadow-[0_16px_40px_rgba(2,16,72,0.06)]">
            <p className="font-display font-bold text-ink text-xl">Full Review Strategy Session</p>
            <p className="text-ink/65 mt-2 leading-relaxed">90 minutes, £250. Your whole business, and a plan of what to automate first.</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate('/contact')}
            className="group inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white rounded-full px-7 py-3.5 font-bold text-[15px] transition-colors"
            data-testid="start-here-book"
          >
            Book your consultation
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="/example-plan"
            className="inline-flex items-center gap-2 text-ink font-bold hover:text-brand-600 transition-colors"
            data-testid="start-here-example-plan"
          >
            See an example plan
            <ArrowRight size={17} className="text-brand-600" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default StartHere;
