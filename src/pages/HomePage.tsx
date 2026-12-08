import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Award,
  ShieldCheck,
  Wrench,
  ChevronLeft,
  ChevronRight,
  Star,
  ZoomIn,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPANY_INFO,
  PROJECT_GALLERY,
  SERVICES_LIST,
  TESTIMONIALS,
} from '../data/emanData';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { CtaBanner } from '../components/CtaBanner';
import { ContactSection } from '../components/ContactSection';
import { LocationMap } from '../components/LocationMap';
import { LightboxModal } from '../components/LightboxModal';

interface HomePageProps {
  onOpenQuote: (defaultService?: string) => void;
}

const FEATURE_BOXES = [
  {
    title: 'Quality Materials',
    description:
      'We source only certified, durable materials to ensure long-lasting project performance.',
    image: '/eman-assets/feat-3.png',
    elevated: false,
  },
  {
    title: 'Experienced Team',
    description:
      'Our engineers and technicians bring over a decade of hands-on industry expertise.',
    image: '/eman-assets/feat-2.png',
    elevated: true,
  },
  {
    title: 'Unique Technologies',
    description:
      'We deploy modern tools and methods to deliver efficient, cutting-edge solutions.',
    image: '/eman-assets/feat-1.png',
    elevated: false,
  },
];

interface HeroSlide {
  id: number;
  image: string;
  imageAlt: string;
  heading: string;
  description: string;
  primaryCta:
    | { label: string; type: 'link'; to: string }
    | { label: string; type: 'quote' };
  secondaryCta?: { label: string; to: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: '/eman-assets/hero-bg.jpg',
    imageAlt: 'EMAN Engineering civil and industrial construction site',
    heading: 'Strong Hand',
    description: 'Your Trusted Partner in Engineering Excellence',
    primaryCta: { label: 'View Our Projects', type: 'link', to: '/portfolio' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
  },
  {
    id: 2,
    image: '/eman-assets/banner-engineers.jpg',
    imageAlt: 'Certified EMAN engineers inspecting infrastructure operations',
    heading: 'Building Dreams with Precision and Excellence',
    description:
      'Our team of certified professionals, advanced tools, and strict safety policies make us a reliable partner in infrastructure development across Nigeria.',
    primaryCta: { label: 'Request a Quote', type: 'quote' },
  },
  {
    id: 3,
    image: '/eman-assets/why-bg.jpg',
    imageAlt: 'Industrial engineering and procurement facility',
    heading: 'Engineering Excellence. Delivering Quality.',
    description:
      'Providing reliable engineering, procurement and construction solutions.',
    primaryCta: { label: 'Explore Our Services', type: 'link', to: '/services' },
  },
  {
    id: 4,
    image: '/eman-assets/service-mechanical.jpg',
    imageAlt: 'Oil and gas piping and mechanical engineering operations',
    heading: 'Your Trusted Partner in Engineering Solutions',
    description:
      'Combining expertise, innovation and quality to deliver dependable engineering solutions.',
    primaryCta: { label: 'Get in Touch', type: 'link', to: '/contact' },
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote }) => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartXRef = React.useRef<number | null>(null);
  const resumeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestPhotos = PROJECT_GALLERY.slice(0, 12);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || heroPaused) return;
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleManualSlide = (nextIndex: number) => {
    setHeroIdx((nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length);
    setHeroPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setHeroPaused(false);
    }, 8000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    setHeroPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 45) {
      handleManualSlide(delta > 0 ? heroIdx + 1 : heroIdx - 1);
    } else {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(() => setHeroPaused(false), 6000);
    }
  };

  const activeSlide = HERO_SLIDES[heroIdx];
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div>
      {/* 1. AUTOMATIC HERO IMAGE SLIDESHOW */}
      <section
        aria-roledescription="carousel"
        aria-label="EMAN Engineering Highlights"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden bg-[#021343] text-white min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] flex items-center pt-16 pb-48 sm:pt-20 sm:pb-56 lg:pt-24 lg:pb-60 select-none"
      >
        {/* Crossfading Background Slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== heroIdx}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              idx === heroIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#021343]/75 via-black/55 to-black/70"
              aria-hidden="true"
            />
          </div>
        ))}

        {/* Previous / Next Navigation Arrows */}
        <button
          type="button"
          onClick={() => handleManualSlide(heroIdx - 1)}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#FF6700] border border-white/25 text-white items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={() => handleManualSlide(heroIdx + 1)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#FF6700] border border-white/25 text-white items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Active Slide Text & CTAs */}
        <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-14 w-full text-center">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto space-y-5"
          >
            {activeSlide.id === 1 && (
              <p className="font-['Montserrat',sans-serif] text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#FF6700]">
                # {activeSlide.heading}
              </p>
            )}

            {activeSlide.id === 1 ? (
              <h1 className="font-['Montserrat',sans-serif] text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.15] text-white">
                {activeSlide.description}
              </h1>
            ) : (
              <>
                <h1 className="font-['Montserrat',sans-serif] text-3xl sm:text-5xl lg:text-[50px] font-extrabold leading-[1.15] text-white">
                  {activeSlide.heading}
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
                  {activeSlide.description}
                </p>
              </>
            )}

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              {activeSlide.primaryCta.type === 'link' ? (
                <Link
                  to={activeSlide.primaryCta.to}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white text-white font-['Montserrat',sans-serif] text-[13px] sm:text-[14px] font-semibold uppercase tracking-wider hover:bg-[#FF6700] hover:border-[#FF6700] transition-colors"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#FF6700] border-2 border-[#FF6700] text-white font-['Montserrat',sans-serif] text-[13px] sm:text-[14px] font-semibold uppercase tracking-wider hover:bg-[#54046A] hover:border-[#54046A] transition-colors"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              {activeSlide.secondaryCta && (
                <Link
                  to={activeSlide.secondaryCta.to}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#FF6700] border-2 border-[#FF6700] text-white font-['Montserrat',sans-serif] text-[13px] sm:text-[14px] font-semibold uppercase tracking-wider hover:bg-[#54046A] hover:border-[#54046A] transition-colors"
                >
                  <span>{activeSlide.secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Navigation Dots & Mobile Arrow Controls (positioned clearly above the overlapping feature cards) */}
        <div className="absolute bottom-32 sm:bottom-36 lg:bottom-44 left-0 right-0 z-20 flex items-center justify-center gap-4 px-4">
          <button
            type="button"
            onClick={() => handleManualSlide(heroIdx - 1)}
            aria-label="Previous slide"
            className="sm:hidden w-9 h-9 rounded-full bg-black/45 border border-white/30 text-white flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5 bg-black/30 backdrop-blur-xs px-3.5 py-2 rounded-full">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleManualSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.heading}`}
                aria-current={idx === heroIdx ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === heroIdx
                    ? 'w-8 bg-[#FF6700]'
                    : 'w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleManualSlide(heroIdx + 1)}
            aria-label="Next slide"
            className="sm:hidden w-9 h-9 rounded-full bg-black/45 border border-white/30 text-white flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 2. OVERLAPPING 3-CARD FEATURE ROW */}
      <section className="relative z-20 -mt-28 sm:-mt-32 lg:-mt-36 pb-16">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 shadow-xl rounded-sm overflow-hidden md:overflow-visible bg-white md:bg-transparent">
            {FEATURE_BOXES.map((box) => (
              <div
                key={box.title}
                className={`bg-white border border-[#f5f5f5] flex flex-col items-center text-center transition-transform duration-300 ${
                  box.elevated
                    ? 'md:-mt-8 md:pt-16 md:pb-16 pt-10 pb-10 px-8 lg:px-10 shadow-lg relative z-10'
                    : 'pt-10 pb-10 px-8 lg:px-10'
                }`}
              >
                <div className="h-20 flex items-center justify-center mb-6">
                  <img
                    src={box.image}
                    alt={box.title}
                    referrerPolicy="no-referrer"
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <h2 className="font-['Montserrat',sans-serif] text-[18px] font-extrabold text-[#021343] mb-4">
                  {box.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#565656]">{box.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION / WELCOME SECTION */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[16px] overflow-hidden shadow-md border border-slate-100">
                <img
                  src="/eman-assets/welcome-img.jpg"
                  alt="EMAN Engineering Team on Site"
                  referrerPolicy="no-referrer"
                  className="w-full h-[380px] sm:h-[460px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700]">
                Welcome
              </p>
              <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#021343] leading-tight">
                Proudly Nigerian. Globally Trusted.
              </h2>
              <p className="font-['Montserrat',sans-serif] text-lg font-semibold text-[#54046A]">
                We&apos;re glad you&apos;re here.
              </p>
              <p className="text-[16px] leading-[1.75] text-[#565656]">
                At EMAN Engineering, we combine local expertise with global standards to deliver
                top-tier Engineering, Procurement, and Construction (EPC) services across Nigeria.
                Whether you&apos;re looking to build, upgrade, or maintain infrastructure, our
                experienced team is ready to provide reliable, safe, and cost-effective solutions
                tailored to your needs.
              </p>

              {/* Highlight Box */}
              <div className="bg-slate-50 rounded-[16px] p-5 border border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  'Comprehensive Services',
                  'Advanced Technology',
                  'Transparent Communication',
                ].map((label) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#FF6700] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#021343]">{label}</span>
                  </div>
                ))}
              </div>

              {/* Bottom CTA & 24/7 Support Strip */}
              <div className="pt-4 border-t border-[#e9e9e9] flex flex-col sm:flex-row sm:items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-[14px] font-semibold uppercase tracking-wide eman-sweep-btn whitespace-nowrap"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="sm:border-l sm:border-[#e9e9e9] sm:pl-6 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#FF6700]/10 text-[#FF6700] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      call support center 24X7
                    </p>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="font-['Montserrat',sans-serif] text-lg font-bold text-[#021343] hover:text-[#FF6700] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ANIMATED HEADLINE & ENGINEERS BANNER */}
      <section className="py-10 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-[1140px] mx-auto px-4 py-4">
          <AnimatedHeadline />
        </div>
      </section>

      <section
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/eman-assets/banner-engineers.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#021343]/75" aria-hidden="true" />
        <div className="relative z-10 max-w-[1140px] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-['Montserrat',sans-serif] text-xl sm:text-2xl lg:text-[28px] font-semibold leading-snug text-white max-w-3xl">
            Our team of certified professionals, advanced tools, and strict safety policies have
            made us a reliable partner in infrastructure development across Nigeria.
          </h2>
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wide eman-sweep-btn whitespace-nowrap shrink-0"
          >
            <span>Request for a Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 5. OUR SERVICES SECTION */}
      <section
        className="relative py-20 lg:py-24 bg-cover bg-center"
        style={{ backgroundImage: "url('/eman-assets/why-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#021343]/75" aria-hidden="true" />
        <div className="relative z-10 max-w-[1140px] mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-white">
              Our Services
            </h2>
            <div className="w-24 h-1 bg-[#FF6700] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES_LIST.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.slug}`}
                className="group bg-white rounded-sm overflow-hidden shadow-lg flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 border border-t-0 border-[#f5f5f5] flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-['Montserrat',sans-serif] text-[20px] font-bold text-[#54046A] group-hover:text-[#FF6700] transition-colors mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#565656] leading-relaxed line-clamp-3">
                      {service.summary}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6700]">
                    <span>Explore Capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US + COUNTERS */}
      <section className="py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#021343]">
              Why Choose <span className="text-[#FF6700]">US</span>
            </h2>
            <div className="w-24 h-1 bg-[#54046A] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {/* Card 1: Proven Track Record */}
            <div className="rounded-[20px] border-2 border-[#7A7A7A]/40 p-8 flex flex-col justify-between bg-white shadow-sm hover:border-[#FF6700] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FF6700]/10 text-[#FF6700] flex items-center justify-center mb-5">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-['Montserrat',sans-serif] text-xl font-bold text-[#54046A] mb-3">
                  Proven Track Record
                </h3>
                <p className="text-[15px] leading-relaxed text-[#565656]">
                  With over a decade of experience, we’ve successfully executed complex civil,
                  mechanical, and electrical engineering projects for top oil, gas, and industrial
                  clients.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-500">Projects Completed</p>
                <p className="font-['Montserrat',sans-serif] text-4xl font-extrabold text-[#54046A] mt-1">
                  <AnimatedCounter target={89} suffix="+" />
                </p>
              </div>
            </div>

            {/* Card 2: Certified & Compliant */}
            <div
              className="relative rounded-[20px] border-2 border-[#7A7A7A]/40 p-8 flex flex-col justify-between overflow-hidden text-white shadow-sm group"
              style={{ backgroundImage: "url('/eman-assets/projects-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div
                className="absolute inset-0 bg-[#021343]/85 group-hover:bg-[#54046A]/85 transition-colors"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#FF6700] text-white flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-['Montserrat',sans-serif] text-xl font-bold text-white mb-3">
                  Certified &amp; Compliant
                </h3>
                <p className="text-[14px] leading-relaxed text-slate-200 mb-3">
                  We operate with full compliance to local and international standards, including:
                </p>
                <ul className="text-[14px] text-white space-y-1.5 list-disc list-inside">
                  <li>ISO 9001:2015 (Quality Management Systems)</li>
                  <li>DPR Registration</li>
                  <li>NCDMB Certification</li>
                </ul>
                <p className="text-[13px] text-slate-200 mt-3">
                  This means your project is in safe, qualified hands.
                </p>
              </div>
              <div className="relative z-10 pt-6 mt-6 border-t border-white/25">
                <p className="text-sm font-semibold text-slate-200">Certified Engineers</p>
                <p className="font-['Montserrat',sans-serif] text-4xl font-extrabold text-[#FF6700] mt-1">
                  <AnimatedCounter target={50} suffix="+" />
                </p>
              </div>
            </div>

            {/* Card 3: Modern Tools & Technology */}
            <div
              className="relative rounded-[20px] border-2 border-[#7A7A7A]/40 p-8 flex flex-col justify-between overflow-hidden text-white shadow-sm group"
              style={{ backgroundImage: "url('/eman-assets/cta-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div
                className="absolute inset-0 bg-[#021343]/85 group-hover:bg-[#54046A]/85 transition-colors"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#FF6700] text-white flex items-center justify-center mb-5">
                  <Wrench className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-['Montserrat',sans-serif] text-xl font-bold text-white mb-3">
                  Modern Tools &amp; Technology
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-200">
                  We leverage cutting-edge tools, software, and field-tested equipment to ensure
                  efficiency, precision, and safety on every project.
                </p>
              </div>
              <div className="relative z-10 pt-6 mt-6 border-t border-white/25">
                <p className="text-sm font-semibold text-slate-200">Years of Industry Experience</p>
                <p className="font-['Montserrat',sans-serif] text-4xl font-extrabold text-[#FF6700] mt-1">
                  <AnimatedCounter target={12} suffix="+" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST PROJECTS GALLERY */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#021343]">
              Latest Projects
            </h2>
            <div className="w-24 h-1 bg-[#FF6700] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {latestPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-lg overflow-hidden bg-slate-200 shadow-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6700]"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021343]/85 via-[#021343]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
                  <div className="self-end w-8 h-8 rounded-full bg-[#FF6700] text-white flex items-center justify-center">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FF6700]">
                      {photo.category}
                    </p>
                    <p className="text-xs font-semibold text-white line-clamp-2 mt-0.5">
                      {photo.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wider eman-sweep-btn"
            >
              <span>More Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CTA BANNER ("Let's build something great together!") */}
      <CtaBanner onOpenQuote={() => onOpenQuote()} />

      {/* 9. TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700] mb-2">
              Client Feedback
            </p>
            <h2 className="font-['Montserrat',sans-serif] text-3xl sm:text-4xl font-extrabold text-[#021343]">
              What Industry Partners Say
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-slate-50 border border-slate-200 rounded-[20px] p-8 sm:p-12 text-center relative shadow-sm">
              <div className="flex items-center justify-center gap-1 mb-5" aria-label="5 out of 5 stars">
                {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#FF6700] fill-[#FF6700]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="text-base sm:text-lg leading-relaxed text-[#1e2432] italic mb-7">
                “{currentTestimonial.quote}”
              </blockquote>

              <div className="flex items-center justify-center gap-3.5">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.author}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                />
                <div className="text-left">
                  <p className="font-['Montserrat',sans-serif] text-base font-bold text-[#021343]">
                    {currentTestimonial.author}
                  </p>
                  <p className="text-xs font-medium text-[#565656]">{currentTestimonial.role}</p>
                </div>
              </div>

              {/* Carousel Prev / Next Controls */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white text-[#021343] hover:bg-[#FF6700] hover:text-white hover:border-[#FF6700] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTestimonialIdx(i)}
                      aria-label={`View testimonial ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        i === testimonialIdx
                          ? 'w-7 bg-[#FF6700]'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white text-[#021343] hover:bg-[#FF6700] hover:text-white hover:border-[#FF6700] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <ContactSection />

      {/* 11. INTERACTIVE GOOGLE MAP */}
      <LocationMap />

      {/* Lightbox Modal for Latest Projects */}
      <LightboxModal
        photos={latestPhotos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
