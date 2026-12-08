import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, PAST_PROJECTS, SERVICES_LIST } from '../data/emanData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        services: SERVICES_LIST.slice(0, 3),
        projects: PAST_PROJECTS.slice(0, 3),
        articles: BLOG_ARTICLES.slice(0, 2),
      };
    }
    return {
      services: SERVICES_LIST.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.capabilities.some((c) => c.toLowerCase().includes(q))
      ).slice(0, 4),
      projects: PAST_PROJECTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q)
      ).slice(0, 5),
      articles: BLOG_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  if (!isOpen) return null;

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[#021343]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search EMAN Engineering website"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[14px] max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#FF6700] shrink-0" aria-hidden="true" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, past projects, clients (e.g. OML 30, Piping, NLNG)..."
            className="w-full text-[15px] text-[#1e2432] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {results.services.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Services
              </p>
              <div className="space-y-1.5">
                {results.services.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(`/services#${s.slug}`)}
                    className="w-full text-left px-3.5 py-2.5 rounded hover:bg-[#FF6700]/10 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div>
                      <p className="font-['Montserrat',sans-serif] text-sm font-bold text-[#021343] group-hover:text-[#FF6700]">
                        {s.title}
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1">{s.summary}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF6700] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.projects.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Past Projects
              </p>
              <div className="space-y-1.5">
                {results.projects.map((p) => (
                  <button
                    key={p.sno}
                    type="button"
                    onClick={() => goTo('/portfolio')}
                    className="w-full text-left px-3.5 py-2.5 rounded hover:bg-[#FF6700]/10 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#021343] group-hover:text-[#FF6700]">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {p.client} · {p.location}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF6700] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.articles.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Engineering Blog
              </p>
              <div className="space-y-1.5">
                {results.articles.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => goTo('/blog')}
                    className="w-full text-left px-3.5 py-2.5 rounded hover:bg-[#FF6700]/10 flex items-center justify-between gap-3 transition-colors group"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#021343] group-hover:text-[#FF6700]">
                        {a.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {a.category} · {a.date}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF6700] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.services.length === 0 &&
            results.projects.length === 0 &&
            results.articles.length === 0 && (
              <p className="text-center text-sm text-slate-500 py-8">
                No matching services, projects, or articles found for “{query}”.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
