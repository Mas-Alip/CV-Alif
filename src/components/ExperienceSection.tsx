import { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, Layers, MapPin } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [selectedExpId, setSelectedExpId] = useState<string>(PROFILE_DATA.experiences[0].id);
  const [showAll, setShowAll] = useState<boolean>(false);

  const selectedExp =
    PROFILE_DATA.experiences.find((item) => item.id === selectedExpId) ??
    PROFILE_DATA.experiences[0];

  const displayedExperiences = showAll ? PROFILE_DATA.experiences : [selectedExp];

  return (
    <section
      id="experience"
      className="border-b border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs font-medium text-[#38BDF8]">
              {t(PROFILE_DATA.sections.experience.kicker, lang)}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t(PROFILE_DATA.sections.experience.title, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {t(PROFILE_DATA.sections.experience.subtitle, lang)}
            </p>
          </motion.div>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Mode tampilan pengalaman' : 'Experience view mode'}
            className="flex items-center gap-1.5 self-start rounded-xl border border-white/[0.08] bg-[#111827]/90 p-1.5 sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setShowAll(false)}
              aria-pressed={!showAll}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !showAll
                  ? 'bg-[#10B981] text-[#042F2E]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(PROFILE_DATA.sections.experience.focusModeLabel, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAll(true)}
              aria-pressed={showAll}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showAll
                  ? 'bg-[#10B981] text-[#042F2E]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(PROFILE_DATA.sections.experience.showAllLabel, lang)} (4)</span>
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left Interactive Chronological Timeline Rail */}
          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Daftar riwayat pekerjaan' : 'Work history timeline'}
            aria-orientation="vertical"
            className="flex flex-col gap-3 lg:col-span-5"
          >
            {PROFILE_DATA.experiences.map((item) => {
              const isSelected = !showAll && item.id === selectedExp.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected || showAll}
                  onClick={() => {
                    setSelectedExpId(item.id);
                    setShowAll(false);
                  }}
                  className={`group flex w-full flex-col rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#10B981]/60 bg-[#111827] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.25)]'
                      : 'border-white/[0.08] bg-[#111827]/60 hover:border-white/20 hover:bg-[#111827]/90'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-semibold ${
                        isSelected ? 'text-[#10B981]' : 'text-[#38BDF8]'
                      }`}
                    >
                      {item.code} · {item.organization}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {t(item.period, lang)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-base font-bold text-[#F8FAFC]">
                    {t(item.role, lang)}
                  </div>
                  <div className="mt-1 text-xs text-[#94A3B8]">{item.locations}</div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Responsibility Panel */}
          <div className="space-y-5 lg:col-span-7">
            {displayedExperiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                  <span className="font-mono font-semibold text-[#38BDF8]">
                    {exp.code} · {exp.organization}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[#10B981]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {t(exp.period, lang)}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold text-[#F8FAFC]">
                  {t(exp.role, lang)}
                </h3>

                <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <MapPin className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>{exp.locations}</span>
                </div>

                <p className="mt-3.5 border-t border-white/[0.08] pt-3.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {t(exp.summary, lang)}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights[lang].map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.08] pt-4 font-mono text-xs text-[#38BDF8]">
                  {exp.tools.map((tool, index) => (
                    <span key={tool} className="inline-flex items-center gap-2.5">
                      <span>{tool}</span>
                      {index < exp.tools.length - 1 && (
                        <span className="text-[#475569]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
