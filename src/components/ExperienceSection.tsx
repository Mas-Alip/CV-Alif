import { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number>(0);
  const exp = PROFILE_DATA.experiences[0];
  const highlights = exp.highlights[lang];

  const focusLabels =
    lang === 'id'
      ? ['Rekonsiliasi & BRV', 'SLIK & Parser IDEB', 'Otomasi SP 1–3 & Kas']
      : ['Reconciliation & BRV', 'SLIK & IDEB Parser', 'SP 1–3 & Cash Audit'];

  return (
    <section
      id="experience"
      className="print-compact-section border-b border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-[#38BDF8] print-text-accent">
            {t(PROFILE_DATA.sections.experience.kicker, lang)}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl print-text-primary">
            {t(PROFILE_DATA.sections.experience.title, lang)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base print-text-secondary">
            {t(PROFILE_DATA.sections.experience.subtitle, lang)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left Timeline Node Summary */}
          <div className="print-surface print-break-inside-avoid rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] print-text-secondary">
              <span className="font-mono text-[#38BDF8] print-text-accent">{exp.code}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{t(exp.period, lang)}</span>
            </div>

            <h3 className="mt-3 text-xl font-bold text-[#F8FAFC] print-text-primary">
              {t(exp.role, lang)}
            </h3>

            <div className="mt-2 flex flex-col gap-1.5 text-sm text-[#94A3B8] print-text-secondary">
              <div className="inline-flex items-center gap-2">
                <Building2 className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>{t(exp.organization, lang)}</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>{exp.locations}</span>
              </div>
            </div>

            <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#94A3B8] print-text-secondary">
              {t(exp.summary, lang)}
            </p>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <div className="text-xs font-medium text-[#94A3B8] print-text-secondary">
                {lang === 'id' ? 'Perangkat & Alur Kerja:' : 'Core Tools & Workflows:'}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#38BDF8] print-text-accent">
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
            </div>
          </div>

          {/* Right Interactive Responsibility Timeline */}
          <div className="print-surface rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-7">
            <div
              role="tablist"
              aria-label={lang === 'id' ? 'Fokus Tanggung Jawab' : 'Responsibility Focus'}
              className="no-print mb-5 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
            >
              {focusLabels.map((label, idx) => {
                const isSelected = activeHighlightIndex === idx;
                return (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveHighlightIndex(idx)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#10B981] text-[#042F2E]'
                        : 'border border-white/[0.08] bg-[#0B0F19]/60 text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span className="mr-1.5 font-mono opacity-80">0{idx + 1}.</span>
                    {label}
                  </button>
                );
              })}
            </div>

            <ol className="space-y-4">
              {highlights.map((item, idx) => {
                const isFocused = activeHighlightIndex === idx;
                return (
                  <li
                    key={idx}
                    className={`print-break-inside-avoid rounded-lg border p-4 transition-colors duration-200 ${
                      isFocused
                        ? 'border-[#10B981]/50 bg-[#0B0F19]/80'
                        : 'border-white/[0.06] bg-[#0B0F19]/40 hover:border-white/[0.12]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveHighlightIndex(idx)}
                      className="flex w-full items-start gap-3.5 text-left cursor-pointer"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 transition-colors ${
                          isFocused ? 'text-[#10B981]' : 'text-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center gap-2 font-mono text-xs text-[#38BDF8] print-text-accent">
                          <span>0{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{focusLabels[idx]}</span>
                        </div>
                        <p
                          className={`text-sm leading-relaxed print-text-primary ${
                            isFocused ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'
                          }`}
                        >
                          {item}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
