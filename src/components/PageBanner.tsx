import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  title: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  breadcrumb,
  backgroundImage = '/eman-assets/hero-bg.jpg',
}) => {
  return (
    <section
      className="relative py-20 sm:py-24 bg-cover bg-center text-white"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="absolute inset-0 bg-[#021343]/75" aria-hidden="true" />
      <div className="relative z-10 max-w-[1140px] mx-auto px-4 text-center">
        <h1 className="font-['Montserrat',sans-serif] text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          {title}
        </h1>
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-sm font-medium text-white/90"
        >
          <Link to="/" className="hover:text-[#FF6700] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#FF6700]" aria-hidden="true" />
          <span className="text-[#FF6700] font-semibold">{breadcrumb}</span>
        </nav>
      </div>
    </section>
  );
};
