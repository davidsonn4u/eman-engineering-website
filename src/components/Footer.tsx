import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/emanData';
import { SocialIcons } from './Header';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: 'error', text: data.error || 'Subscription failed.' });
      } else {
        setFeedback({ type: 'success', text: 'Subscribed to EMAN Engineering updates.' });
        setEmail('');
      }
    } catch {
      setFeedback({ type: 'error', text: 'Unable to reach server. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FF6700] text-white">
      <div className="max-w-[1140px] mx-auto px-4 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Logo, Safety Commitment, Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block bg-white rounded px-3 py-2 shadow-sm">
              <img
                src="/eman-assets/logo.png"
                alt="EMAN Engineering & Construction Company Ltd"
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-[15px] leading-[26px] text-white/95">
              {COMPANY_INFO.safetyStatement}
            </p>
            <SocialIcons variant="footer" />
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-['Montserrat',sans-serif] text-[18px] font-bold text-white mb-5">
              Useful Links
            </h3>
            <ul className="space-y-3 text-[15px]">
              <li>
                <Link to="/" className="text-white/90 hover:text-white hover:underline transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about-us"
                  className="text-white/90 hover:text-white hover:underline transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-white/90 hover:text-white hover:underline transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-white/90 hover:text-white hover:underline transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-white/90 hover:text-white hover:underline transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/90 hover:text-white hover:underline transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-['Montserrat',sans-serif] text-[18px] font-bold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-[15px]">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-white/90 hover:text-white hover:underline transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Subscribe Now & Contact Info */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-['Montserrat',sans-serif] text-[18px] font-bold text-white mb-3">
                Subscribe Now
              </h3>
              <p className="text-[15px] text-white/95 mb-4">
                Don’t miss our future updates! Get Subscribed Today!
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <label htmlFor="footer-subscribe-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="footer-subscribe-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-4 py-3 rounded-[2px] bg-white text-[#1e2432] placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#54046A]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-3 rounded-[2px] bg-[#54046A] hover:bg-[#3f0350] text-white font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-60 whitespace-nowrap"
                  >
                    {submitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {feedback && (
                  <p
                    className={`text-xs flex items-center gap-1.5 px-2.5 py-1.5 rounded ${
                      feedback.type === 'success'
                        ? 'bg-white/20 text-white'
                        : 'bg-[#54046A] text-white'
                    }`}
                  >
                    {feedback.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>{feedback.text}</span>
                  </p>
                )}
              </form>
            </div>

            <div className="pt-2 border-t border-white/20 space-y-2 text-[13px] text-white/95">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#e55d00] border-t border-white/15">
        <div className="max-w-[1140px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/95">
          <p>© 2025. EMAN Engineering &amp; Construction Company Ltd. All Rights Reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-white/30 hover:bg-white hover:text-[#FF6700] transition-colors text-xs font-semibold uppercase tracking-wide"
          >
            <span>Scroll to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
