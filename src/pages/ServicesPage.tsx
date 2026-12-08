import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/emanData';
import { PageBanner } from '../components/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { ContactSection } from '../components/ContactSection';
import { LocationMap } from '../components/LocationMap';

interface ServicesPageProps {
  onOpenQuote: (defaultService?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div>
      <PageBanner
        title="Our Services"
        breadcrumb="Services"
        backgroundImage="/eman-assets/why-bg.jpg"
      />

      {/* Quick Anchor Bar */}
      <section className="bg-slate-50 border-b border-slate-200 py-5">
        <div className="max-w-[1140px] mx-auto px-4 flex flex-wrap items-center justify-center gap-2.5">
          {SERVICES_LIST.map((s) => (
            <a
              key={s.id}
              href={`#${s.slug}`}
              className="px-4 py-2 rounded bg-white border border-slate-200 text-xs font-['Montserrat',sans-serif] font-bold text-[#021343] hover:bg-[#FF6700] hover:text-white hover:border-[#FF6700] transition-colors whitespace-nowrap"
            >
              {s.shortTitle}
            </a>
          ))}
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4 space-y-20">
          {SERVICES_LIST.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-slate-100 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="rounded-[16px] overflow-hidden shadow-lg border border-slate-200">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-[300px] sm:h-[360px] object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 space-y-5 ${isEven ? 'lg:order-1' : ''}`}>
                  <span className="font-['Montserrat',sans-serif] text-xs font-bold uppercase tracking-widest text-[#FF6700] tabular-nums">
                    0{index + 1}. Engineering Division
                  </span>
                  <h2 className="font-['Montserrat',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#54046A]">
                    {service.title}
                  </h2>
                  <p className="text-[16px] leading-relaxed text-[#565656]">{service.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {service.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2.5 bg-slate-50 rounded-lg p-3 border border-slate-100"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF6700] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#1e2432]">{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(service.shortTitle)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-wider eman-sweep-btn"
                    >
                      <span>Request {service.shortTitle} Quote</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner onOpenQuote={() => onOpenQuote()} />
      <ContactSection />
      <LocationMap />
    </div>
  );
};
