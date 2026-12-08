import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenQuote: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenQuote }) => {
  return (
    <section className="bg-[#54046A] text-white overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-4 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold leading-tight text-white">
              Let&apos;s build something great together!
            </h2>
            <p className="text-[16px] leading-relaxed text-white/90 max-w-2xl">
              Don’t wait any longer to bring your construction dreams to life. Partner with EMAN
              Engineering &amp; Construction Company Ltd and experience unparalleled service, safety,
              and quality.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-[2px] bg-[#FF6700] hover:bg-white hover:text-[#54046A] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/eman-assets/cta-box-img.png"
              alt="EMAN Engineering EPC Construction Team"
              referrerPolicy="no-referrer"
              className="max-h-[300px] w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
