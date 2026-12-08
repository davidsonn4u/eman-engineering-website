import React from 'react';
import { Award, CheckCircle2, Eye, Target, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/emanData';
import { PageBanner } from '../components/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { ContactSection } from '../components/ContactSection';
import { LocationMap } from '../components/LocationMap';

interface AboutPageProps {
  onOpenQuote: (defaultService?: string) => void;
}

const CORE_VALUES = [
  {
    title: 'Professionalism',
    description:
      'Disciplined engineering execution backed by certified personnel and accountable project controls.',
  },
  {
    title: 'Integrity',
    description:
      'Transparent communication, statutory compliance, and ethical delivery across all client engagements.',
  },
  {
    title: 'Innovation',
    description:
      'Modern tools, CMMS/SCADA digital systems, and cost-effective field engineering methodologies.',
  },
  {
    title: 'Excellence',
    description:
      'ISO 9001:2015 quality assurance and ISO 45001:2018 zero-incident safety execution.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenQuote }) => {
  return (
    <div>
      <PageBanner title="About Us" breadcrumb="About Us" />

      {/* Who We Are */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[16px] overflow-hidden border border-slate-100 shadow-lg bg-slate-50">
                <img
                  src="/eman-assets/about-us-img.png"
                  alt="EMAN Engineering & Construction Company Ltd Leadership & Field Engineering"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700]">
                Who We Are
              </p>
              <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#021343] leading-tight">
                Crafting structures that last a lifetime
              </h2>
              <p className="text-[16px] leading-[1.75] text-[#565656]">
                <strong>EMAN Engineering and Construction Company Limited</strong> is an{' '}
                <strong>ISO 9001:2015</strong> and <strong>ISO 45001:2018</strong> certified
                organization, incorporated on <strong>{COMPANY_INFO.incorporatedDate}</strong>, with
                registration number <strong>{COMPANY_INFO.rcNumber}</strong> in Nigeria. As a fully
                independent indigenous company, EMAN has established a strong presence in the oil
                and gas industry, offering services in engineering, procurement, construction,
                trainings, equipment leasing and maintenance of oil and gas facilities.
              </p>
              <p className="text-[16px] leading-[1.75] text-[#565656]">
                Headquartered in Warri, Delta State, in the Niger Delta region of Nigeria, EMAN
                operates with a global perspective on service delivery. The company is supported by a
                team of highly skilled, qualified, and experienced professionals across various
                disciplines, ensuring the capability to execute projects and operational services of
                exceptional quality for multinational and indigenous companies, as well as
                government ministries, departments, and agencies.
              </p>
              <p className="text-[16px] leading-[1.75] text-[#565656]">
                EMAN is committed to delivering cost-effective, safe, and timely projects without
                compromising on safety or quality. The company is guided by its core values of{' '}
                <strong>professionalism, integrity, innovation, and excellence</strong>.
              </p>

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <ShieldCheck className="w-6 h-6 text-[#FF6700] mb-2" />
                  <p className="font-['Montserrat',sans-serif] text-sm font-bold text-[#021343]">
                    ISO 9001:2015
                  </p>
                  <p className="text-xs text-slate-500">Quality Management</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <Award className="w-6 h-6 text-[#FF6700] mb-2" />
                  <p className="font-['Montserrat',sans-serif] text-sm font-bold text-[#021343]">
                    ISO 45001:2018
                  </p>
                  <p className="text-xs text-slate-500">Occupational Health &amp; Safety</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-6 h-6 text-[#FF6700] mb-2" />
                  <p className="font-['Montserrat',sans-serif] text-sm font-bold text-[#021343]">
                    DPR &amp; NCDMB
                  </p>
                  <p className="text-xs text-slate-500">Registered &amp; Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[16px] p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FF6700]/10 text-[#FF6700] flex items-center justify-center">
                <Target className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-['Montserrat',sans-serif] text-xl font-extrabold text-[#021343] uppercase">
                OUR MISSION
              </h3>
              <p className="text-[16px] leading-relaxed text-[#565656]">
                To provide cost-effective, safe, and timely services of exceptional quality in the
                oil and gas industry, driven by innovation and a strong commitment to creating value
                for investments.
              </p>
            </div>

            <div className="bg-white rounded-[16px] p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#54046A]/10 text-[#54046A] flex items-center justify-center">
                <Eye className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-['Montserrat',sans-serif] text-xl font-extrabold text-[#021343] uppercase">
                OUR VISION
              </h3>
              <p className="text-[16px] leading-relaxed text-[#565656]">
                To be the company of choice, recognized for expertise in meeting client satisfaction
                through global standards. We aim to deliver exceptional engineering, procurement,
                construction, operations, and maintenance services, utilizing innovative approaches
                for efficient and effective service delivery.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-14">
            <h3 className="font-['Montserrat',sans-serif] text-2xl font-extrabold text-[#021343] text-center uppercase mb-8">
              OUR VALUES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="bg-white rounded-[12px] p-6 border border-slate-200 text-center space-y-2.5"
                >
                  <span className="font-['Montserrat',sans-serif] text-xs font-bold text-[#FF6700] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h4 className="font-['Montserrat',sans-serif] text-lg font-bold text-[#021343]">
                    {val.title}
                  </h4>
                  <p className="text-sm text-[#565656] leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner onOpenQuote={() => onOpenQuote()} />
      <ContactSection />
      <LocationMap />
    </div>
  );
};
