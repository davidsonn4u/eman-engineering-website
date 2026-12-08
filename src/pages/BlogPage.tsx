import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle } from '../data/emanData';
import { PageBanner } from '../components/PageBanner';
import { CtaBanner } from '../components/CtaBanner';

interface BlogPageProps {
  onOpenQuote: (defaultService?: string) => void;
}

const BLOG_CATEGORIES = [
  'All',
  'HSE & Quality',
  'Electrical & Instrumentation',
  'Mechanical & Piping',
  'Civil & Structural',
] as const;

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenQuote }) => {
  const [category, setCategory] = useState<string>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const visibleArticles =
    category === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === category);

  return (
    <div>
      <PageBanner
        title="Engineering Insights & Blog"
        breadcrumb="Blog"
        backgroundImage="/eman-assets/banner-engineers.jpg"
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700] mb-1">
                Technical Briefings
              </p>
              <h2 className="font-['Montserrat',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#021343]">
                Safety, Field Execution &amp; EPC Standards
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded text-xs font-['Montserrat',sans-serif] font-semibold transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#FF6700] text-white'
                      : 'bg-slate-100 text-[#021343] hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-[16px] border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:border-[#FF6700] transition-colors"
              >
                <div>
                  <div className="h-60 overflow-hidden bg-slate-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="text-[#FF6700] font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-['Montserrat',sans-serif] text-xl font-bold text-[#021343] leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-[15px] text-[#565656] leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-2 text-xs font-['Montserrat',sans-serif] font-bold uppercase tracking-wider text-[#FF6700] hover:text-[#54046A] transition-colors"
                  >
                    <span>Read Technical Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onOpenQuote={() => onOpenQuote()} />

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#021343]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-[16px] max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-slate-900">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-[#FF6700] text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="text-[#FF6700] font-semibold">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h2
                id="blog-modal-title"
                className="font-['Montserrat',sans-serif] text-2xl font-extrabold text-[#021343]"
              >
                {activeArticle.title}
              </h2>
              <div className="space-y-4 text-[15px] leading-relaxed text-[#565656]">
                {activeArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
