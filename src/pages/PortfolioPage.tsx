import React, { useMemo, useState } from 'react';
import { Search, ZoomIn } from 'lucide-react';
import { PAST_PROJECTS, PROJECT_GALLERY } from '../data/emanData';
import { PageBanner } from '../components/PageBanner';
import { CtaBanner } from '../components/CtaBanner';
import { ContactSection } from '../components/ContactSection';
import { LightboxModal } from '../components/LightboxModal';

interface PortfolioPageProps {
  onOpenQuote: (defaultService?: string) => void;
}

const CATEGORIES = [
  'All',
  'Fire & Gas',
  'Electrical & Power',
  'Piping & Mechanical',
  'Civil & Housing',
] as const;

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PAST_PROJECTS.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      <PageBanner
        title="Past Project"
        breadcrumb="Portfolio"
        backgroundImage="/eman-assets/projects-bg.jpg"
      />

      {/* Past Projects Registry Table */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-['Montserrat',sans-serif] text-sm font-bold uppercase tracking-wider text-[#FF6700] mb-1">
                Executed EPC Track Record
              </p>
              <h2 className="font-['Montserrat',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#021343]">
                Project Execution Schedule ({filteredProjects.length} Projects)
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by client, site, or project..."
                className="w-full pl-10 pr-4 py-2.5 rounded border border-slate-300 text-sm focus:outline-none focus:border-[#FF6700]"
              />
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded text-xs font-['Montserrat',sans-serif] font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#FF6700] text-white'
                    : 'bg-slate-100 text-[#021343] hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive Table */}
          <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#021343] text-white text-xs font-['Montserrat',sans-serif] uppercase tracking-wider">
                  <th className="py-3.5 px-4">S/No</th>
                  <th className="py-3.5 px-4">Project Name</th>
                  <th className="py-3.5 px-4">Project Location</th>
                  <th className="py-3.5 px-4">Client</th>
                  <th className="py-3.5 px-4">Execution Company</th>
                  <th className="py-3.5 px-4 text-right">Total Project Man-hours</th>
                  <th className="py-3.5 px-4 text-right">Completed Project</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.sno}
                    className="hover:bg-[#FF6700]/5 transition-colors even:bg-slate-50/70"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#021343] tabular-nums">
                      {project.sno}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#1e2432]">{project.name}</td>
                    <td className="py-3.5 px-4 text-slate-600">{project.location}</td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">{project.client}</td>
                    <td className="py-3.5 px-4 text-[#54046A] font-semibold">
                      {project.executionCompany}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#021343] tabular-nums">
                      {project.manHours}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-600 tabular-nums whitespace-nowrap">
                      {project.completedDate}
                    </td>
                  </tr>
                ))}
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-slate-500">
                      No projects match your current filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Full Field Execution Photo Gallery */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['Montserrat',sans-serif] text-2xl sm:text-3xl font-extrabold text-[#021343]">
              Field Operations &amp; Project Gallery
            </h2>
            <div className="w-24 h-1 bg-[#FF6700] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PROJECT_GALLERY.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-lg overflow-hidden bg-slate-200 shadow-sm text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#021343]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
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
        </div>
      </section>

      <CtaBanner onOpenQuote={() => onOpenQuote()} />
      <ContactSection />

      <LightboxModal
        photos={PROJECT_GALLERY}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
