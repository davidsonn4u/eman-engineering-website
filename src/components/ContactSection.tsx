import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/emanData';

export const ContactSection: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedRef(null);

    if (firstName.trim().length < 2) {
      setError('Please enter your first name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit your message. Please check your entries.');
      } else {
        setSubmittedRef(data.id);
        setFirstName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending your message. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact-section"
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('/eman-assets/contact-bg.jpg')" }}
    >
      {/* 85% light neutral overlay matching the original section */}
      <div className="absolute inset-0 bg-white/85" aria-hidden="true" />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Dark Info Card */}
          <div className="lg:col-span-5 bg-[#021343] text-white rounded-[20px] p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-lg">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6700] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-slate-300 font-medium">Call Support Center 24/7</p>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="font-['Montserrat',sans-serif] text-xl font-bold text-white hover:text-[#FF6700] transition-colors"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6700] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-slate-300 font-medium">Write To Us</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-['Montserrat',sans-serif] text-lg font-bold text-white hover:text-[#FF6700] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6700] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm text-slate-300 font-medium">Visit Us</p>
                  <p className="text-sm text-slate-100 leading-relaxed">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 -mb-10 flex justify-center">
              <img
                src="/eman-assets/contact-info-img.png"
                alt="EMAN Engineering Support Specialist"
                referrerPolicy="no-referrer"
                className="max-h-[260px] w-auto object-contain"
              />
            </div>
          </div>

          {/* Right Contact Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[20px] p-8 sm:p-10 border border-slate-200 shadow-lg flex flex-col justify-center">
            <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700] mb-2">
              Contact Us
            </p>
            <h2 className="font-['Montserrat',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#021343] mb-6">
              Get in touch with us
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="contact-first-name"
                  className="block text-sm font-semibold text-[#1e2432] mb-1.5"
                >
                  First Name <span className="text-[#FF6700]">*</span>
                </label>
                <input
                  id="contact-first-name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name"
                  className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-[#1e2432] text-[15px] focus:bg-white focus:outline-none focus:border-[#FF6700] focus:ring-2 focus:ring-[#FF6700]/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#1e2432] mb-1.5"
                  >
                    Email Address <span className="text-[#FF6700]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-[#1e2432] text-[15px] focus:bg-white focus:outline-none focus:border-[#FF6700] focus:ring-2 focus:ring-[#FF6700]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-semibold text-[#1e2432] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-[#1e2432] text-[15px] focus:bg-white focus:outline-none focus:border-[#FF6700] focus:ring-2 focus:ring-[#FF6700]/20"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#1e2432]"
                  >
                    Message
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {message.length} / 180
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={180}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project requirements..."
                  className="w-full px-4 py-3 rounded bg-slate-50 border border-slate-300 text-[#1e2432] text-[15px] resize-none focus:bg-white focus:outline-none focus:border-[#FF6700] focus:ring-2 focus:ring-[#FF6700]/20"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submittedRef && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-4 py-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Message delivered to EMAN Engineering.</p>
                    <p className="text-xs text-emerald-700 mt-0.5">
                      Reference ID: <span className="font-mono font-semibold">{submittedRef}</span>.
                      Our engineering team will respond shortly.
                    </p>
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wider eman-sweep-btn disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
