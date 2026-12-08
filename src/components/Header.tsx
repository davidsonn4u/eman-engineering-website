import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Search,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/emanData';

interface HeaderProps {
  onOpenQuote: (defaultService?: string) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const SocialIcons: React.FC<{ variant?: 'topbar' | 'footer' | 'dark' }> = ({
  variant = 'topbar',
}) => {
  const baseClass =
    variant === 'topbar'
      ? 'w-7 h-7 flex items-center justify-center rounded text-white hover:text-[#4852ba] transition-colors'
      : variant === 'footer'
      ? 'w-9 h-9 flex items-center justify-center rounded border border-[#5e6d7e] text-white hover:bg-[#5e6d7e] transition-colors'
      : 'w-9 h-9 flex items-center justify-center rounded border border-slate-200 text-[#021343] hover:bg-[#FF6700] hover:text-white hover:border-[#FF6700] transition-colors';

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <a
        href={COMPANY_INFO.socials[0].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="EMAN Engineering on Facebook"
        className={baseClass}
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 320 512" aria-hidden="true">
          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
        </svg>
      </a>
      <a
        href={COMPANY_INFO.socials[1].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="EMAN Engineering on X"
        className={baseClass}
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 512 512" aria-hidden="true">
          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
        </svg>
      </a>
      <a
        href={COMPANY_INFO.socials[2].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="EMAN Engineering on LinkedIn"
        className={baseClass}
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 448 512" aria-hidden="true">
          <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
        </svg>
      </a>
      <a
        href={COMPANY_INFO.socials[3].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="EMAN Engineering on Instagram"
        className={baseClass}
      >
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 448 512" aria-hidden="true">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
      </a>
    </div>
  );
};

export const Header: React.FC<HeaderProps> = ({ onOpenQuote, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Orange Information Bar — visible across all screen sizes matching original reference */}
      <div className="w-full bg-[#FF6700] text-white text-[13px] md:text-[14px] leading-snug relative z-40">
        <div className="max-w-[1322px] mx-auto px-4 py-2 flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">
          <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-1.5 text-center md:text-left">
            <li className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="hover:underline transition-colors whitespace-nowrap"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="hover:underline transition-colors whitespace-nowrap"
              >
                {COMPANY_INFO.email}
              </a>
            </li>
            <li className="inline-flex items-start md:items-center gap-1.5 max-w-full">
              <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5 md:mt-0" aria-hidden="true" />
              <span className="break-words">{COMPANY_INFO.address}</span>
            </li>
          </ul>

          <div className="shrink-0">
            <SocialIcons variant="topbar" />
          </div>
        </div>
      </div>

      {/* Main Navigation Header — sticky bar with original colors and layout */}
      <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
        <div className="border-b border-[#e9e9e9] bg-white">
          <div className="max-w-[1322px] mx-auto px-4 py-2.5 lg:py-0 lg:h-[78px] flex items-center justify-between gap-4">
          {/* Left: Original Company Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700] rounded"
            aria-label="EMAN Engineering & Construction Company Ltd Home"
          >
            <img
              src="/eman-assets/logo.png"
              alt="EMAN ENGINEERING & CONSTRUCTION COMPANY LTD"
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 lg:h-[62px] w-auto object-contain"
            />
          </Link>

          {/* Center: Primary Navigation Links + Search */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-1">
            <nav aria-label="Primary Navigation" className="flex items-center">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-['Open_Sans',sans-serif] text-[15px] font-semibold uppercase tracking-wide whitespace-nowrap shrink-0 px-[15px] py-2 transition-colors ${
                      isActive
                        ? 'text-[#FF6700]'
                        : 'text-[#54046A] hover:text-[#FF6700]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search website"
              className="ml-4 w-[32px] h-[32px] flex items-center justify-center bg-[#54046A] hover:bg-[#FF6700] text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700]"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Request for Quote + Mobile Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search website"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-[2px] bg-[#54046A] hover:bg-[#FF6700] text-white transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[3px] bg-[#54046A] hover:bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700]"
            >
              <span>Request for Quote</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-[3px] border border-[#FF6700] text-[#FF6700] hover:bg-[#FF6700] hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg max-h-[80vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded font-['Montserrat',sans-serif] text-[15px] font-semibold uppercase transition-colors ${
                      isActive
                        ? 'bg-[#FF6700]/10 text-[#FF6700]'
                        : 'text-[#54046A] hover:bg-slate-50 hover:text-[#FF6700]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3.5 px-5 rounded-[3px] bg-[#54046A] hover:bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Request for Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
