import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Code2, Cpu, ExternalLink, FileSpreadsheet, Globe, X } from 'lucide-react';
import {
  PROFILE_DATA,
  type Language,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profileData';
import { filterProjectsByCategory, getCategoryCounts, t } from '../utils/portfolioUtils';

interface ProjectsSectionProps {
  lang: Language;
}

const FILTER_ORDER: ProjectCategory[] = ['all', 'web', 'automation', 'iot'];

function getCategoryIcon(category: ProjectItem['category']) {
  switch (category) {
    case 'web':
      return Globe;
    case 'automation':
      return FileSpreadsheet;
    case 'iot':
      return Cpu;
  }
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjectsByCategory(PROFILE_DATA.projects, selectedCategory);
  const counts = getCategoryCounts(PROFILE_DATA.projects);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="print-compact-section border-b border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-lg"
          >
            <p className="font-mono text-xs font-medium text-[#38BDF8] print-text-accent">
              {t(PROFILE_DATA.sections.projects.kicker, lang)}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl print-text-primary">
              {t(PROFILE_DATA.sections.projects.title, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base print-text-secondary">
              {t(PROFILE_DATA.sections.projects.subtitle, lang)}
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Filter kategori proyek' : 'Filter project categories'}
            className="no-print flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#111827]/90 p-1.5 backdrop-blur-md lg:flex-nowrap lg:shrink-0"
          >
            {FILTER_ORDER.map((categoryKey) => {
              const active = selectedCategory === categoryKey;
              const label = t(PROFILE_DATA.sections.projects.filters[categoryKey], lang);
              return (
                <button
                  key={categoryKey}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(categoryKey)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#10B981] text-[#042F2E]'
                      : 'text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#042F2E]/80' : 'text-[#64748B]'
                    }`}
                  >
                    ({counts[categoryKey]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-bento-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {visibleProjects.map((project, index) => {
            const IconComponent = getCategoryIcon(project.category);
            const isBroken = brokenImages[project.id];
            const shouldSpanWide = selectedCategory === 'all' && project.spanWide;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`print-surface print-break-inside-avoid group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827]/90 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.2)] ${
                  shouldSpanWide ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`no-print relative overflow-hidden bg-[#0B0F19] ${
                    shouldSpanWide ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-full' : 'aspect-[16/10]'
                  }`}
                >
                  {!isBroken ? (
                    <img
                      src={project.image}
                      alt={t(project.title, lang)}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#064E3B]/40 p-6 text-center">
                      <IconComponent className="mb-2 h-9 w-9 text-[#10B981]" aria-hidden="true" />
                      <span className="font-mono text-xs text-[#38BDF8]">{project.code}</span>
                      <span className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                        {t(project.title, lang)}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-transparent to-transparent"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    shouldSpanWide ? 'lg:col-span-6 lg:p-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] print-text-secondary">
                      <span className="font-mono font-semibold text-[#38BDF8] print-text-accent">
                        {project.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#10B981] print-text-accent">
                        {t(project.categoryLabel, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t(project.impactMetric, lang)}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[#F8FAFC] print-text-primary">
                      {t(project.title, lang)}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#94A3B8] print-text-secondary">
                      {t(project.subtitle, lang)}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8] print-text-secondary">
                      {t(project.description, lang)}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#CBD5E1] print-text-secondary">
                      {project.stack.map((tech, techIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {techIdx < project.stack.length - 1 && (
                            <span className="text-[#475569]" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="no-print mt-4 flex flex-wrap items-center gap-3">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#042F2E] transition-colors duration-150 hover:bg-[#34D399] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                        >
                          <span>{t(PROFILE_DATA.sections.projects.liveDemoLabel, lang)}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#0B0F19]/60 px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors duration-150 hover:border-[#10B981]/50 hover:bg-[#1E293B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
                      >
                        <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>{t(PROFILE_DATA.sections.projects.detailsLabel, lang)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Architecture Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/[0.12] bg-[#111827] p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="font-mono font-semibold text-[#38BDF8]">
                    {activeProject.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#10B981]">
                    {t(activeProject.categoryLabel, lang)}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold text-[#F8FAFC] sm:text-2xl"
                >
                  {t(activeProject.title, lang)}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {t(activeProject.subtitle, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={t(PROFILE_DATA.sections.projects.closeLabel, lang)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0F19] text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {t(activeProject.description, lang)}
            </p>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <h4 className="text-xs font-semibold tracking-wide text-[#F8FAFC]">
                {lang === 'id'
                  ? 'Sorotan Implementasi & Arsitektur'
                  : 'Implementation & Architecture Highlights'}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeProject.architectureHighlights[lang].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#94A3B8]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-4">
              <div className="text-xs font-medium text-[#94A3B8]">
                {lang === 'id' ? 'Teknologi yang Digunakan' : 'Technology Stack'}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#38BDF8]">
                {activeProject.stack.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span>{item}</span>
                    {idx < activeProject.stack.length - 1 && (
                      <span className="text-[#475569]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-[#042F2E] transition-colors hover:bg-[#34D399]"
                >
                  <span>{t(PROFILE_DATA.sections.projects.liveDemoLabel, lang)}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-white/[0.12] bg-[#0B0F19] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-white/25 cursor-pointer"
              >
                {t(PROFILE_DATA.sections.projects.closeLabel, lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
