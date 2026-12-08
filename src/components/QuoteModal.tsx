import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { SERVICES_LIST } from '../data/emanData';

interface QuoteModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  defaultService = '',
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || SERVICES_LIST[0].shortTitle);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refCode, setRefCode] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          location: location.trim(),
          details: details.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit quote request.');
      } else {
        setRefCode(data.referenceCode);
        setFullName('');
        setCompany('');
        setEmail('');
        setPhone('');
        setLocation('');
        setDetails('');
      }
    } catch {
      setError('Network error submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#021343]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[16px] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#021343] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF6700]">
              EMAN Engineering &amp; Construction Company Ltd
            </p>
            <h2
              id="quote-modal-title"
              className="font-['Montserrat',sans-serif] text-xl font-bold mt-0.5"
            >
              Request for Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="w-9 h-9 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {refCode ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-['Montserrat',sans-serif] text-xl font-bold text-[#021343]">
                Quote Request Received
              </h3>
              <p className="text-sm text-slate-600">
                Thank you for contacting EMAN Engineering. Our commercial &amp; estimating team will
                review your scope and follow up promptly.
              </p>
              <p className="text-xs bg-slate-100 inline-block px-3 py-1.5 rounded font-mono font-semibold text-[#021343]">
                Reference: {refCode}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setRefCode(null);
                    onClose();
                  }}
                  className="px-6 py-3 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-sm font-semibold uppercase tracking-wider eman-sweep-btn"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Full Name <span className="text-[#FF6700]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Engr. / Mr. / Ms."
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Email Address <span className="text-[#FF6700]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Phone Number <span className="text-[#FF6700]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Service Discipline <span className="text-[#FF6700]">*</span>
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#FF6700]"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.shortTitle}>
                        {s.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                    Project Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Delta State, Rivers, Edo"
                    className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1e2432] mb-1">
                  Scope &amp; Technical Summary
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Briefly describe project timeline, specifications, or equipment required..."
                  className="w-full px-3.5 py-2.5 rounded border border-slate-300 text-sm resize-none focus:outline-none focus:border-[#FF6700]"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded px-3.5 py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-[#021343]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#FF6700] text-white font-['Montserrat',sans-serif] text-xs font-semibold uppercase tracking-wider eman-sweep-btn disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Submitting...' : 'Submit Request'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
