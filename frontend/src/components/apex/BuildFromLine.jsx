import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BuildFromLine = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-16 lg:py-20" data-testid="build-from-line">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center rounded-[28px] border border-black/8 bg-[#F4F6FB] px-8 py-10">
          <p className="text-ink text-lg lg:text-xl leading-relaxed">
            Automation builds start from £8,000. Every project is scoped and priced in writing before we start.
          </p>
          <button
            onClick={() => navigate('/pricing')}
            className="group mt-6 inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors"
            data-testid="see-pricing"
          >
            See pricing
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BuildFromLine;
