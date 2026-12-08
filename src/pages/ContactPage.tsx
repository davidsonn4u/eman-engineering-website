import React from 'react';
import { PhoneCall, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/emanData';
import { PageBanner } from '../components/PageBanner';
import { ContactSection } from '../components/ContactSection';
import { LocationMap } from '../components/LocationMap';
import { SocialIcons } from '../components/Header';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageBanner title="Contact" breadcrumb="Contact" />

      {/* Direct Contact Cards matching the original Contact page */}
      <section className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[16px] border border-slate-200 p-7 bg-slate-50 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FF6700] text-white flex items-center justify-center">
                <PhoneCall className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                call support center 24/7
              </p>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="block font-['Montserrat',sans-serif] text-xl font-bold text-[#021343] hover:text-[#FF6700] transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>

            <div className="rounded-[16px] border border-slate-200 p-7 bg-slate-50 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FF6700] text-white flex items-center justify-center">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                write to us
              </p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="block font-['Montserrat',sans-serif] text-lg font-bold text-[#021343] hover:text-[#FF6700] transition-colors break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </div>

            <div className="rounded-[16px] border border-slate-200 p-7 bg-slate-50 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FF6700] text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">visit us</p>
              <p className="text-sm font-semibold text-[#021343] leading-relaxed">
                {COMPANY_INFO.addressWithNumber}
              </p>
              <div className="pt-1">
                <SocialIcons variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <LocationMap heightClass="h-[420px]" />
    </div>
  );
};
