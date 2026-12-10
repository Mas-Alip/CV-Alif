import { motion } from 'motion/react';
import { Calculator, Code2, Cpu, GraduationCap } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface SkillsAndEducationSectionProps {
  lang: Language;
}

function getPillarIcon(id: string) {
  if (id === 'pillar-finance') return Calculator;
  if (id === 'pillar-web') return Code2;
  return Cpu;
}

export function SkillsAndEducationSection({ lang }: SkillsAndEducationSectionProps) {
  const edu = PROFILE_DATA.education[0];

  return (
    <section
      id="skills"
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
            {t(PROFILE_DATA.sections.skills.kicker, lang)}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl print-text-primary">
            {t(PROFILE_DATA.sections.skills.title, lang)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base print-text-secondary">
            {t(PROFILE_DATA.sections.skills.subtitle, lang)}
          </p>
        </motion.div>

        {/* 3-Pillar Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROFILE_DATA.skillPillars.map((pillar, idx) => {
            const Icon = getPillarIcon(pillar.id);
            const isCyan = pillar.accent === 'cyan';

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="print-surface print-break-inside-avoid flex flex-col rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#10B981]/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isCyan ? 'text-[#38BDF8]' : 'text-[#10B981]'
                    } print-text-accent`}
                  >
                    {pillar.code}
                  </span>
                  <Icon
                    className={`h-5 w-5 ${
                      isCyan ? 'text-[#38BDF8]' : 'text-[#10B981]'
                    } print-text-accent`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#F8FAFC] print-text-primary">
                  {t(pillar.title, lang)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] print-text-secondary">
                  {t(pillar.subtitle, lang)}
                </p>

                <ul className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                  {pillar.skills.map((skill) => (
                    <li
                      key={skill.name.en}
                      className="flex flex-col gap-0.5 py-3 first:pt-3.5 last:pb-0"
                    >
                      <span className="text-sm font-semibold text-[#F8FAFC] print-text-primary">
                        {t(skill.name, lang)}
                      </span>
                      <span className="font-mono text-xs text-[#94A3B8] print-text-secondary">
                        {t(skill.level, lang)}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Academic Foundation Block */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="print-surface print-break-inside-avoid mt-10 rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md sm:p-7"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#38BDF8] print-text-accent">
                <GraduationCap className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>{t(PROFILE_DATA.sections.education.kicker, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{edu.code}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#F8FAFC] print-text-primary">
                {t(PROFILE_DATA.sections.education.title, lang)}
              </h3>
              <p className="mt-2 text-sm font-semibold text-[#10B981] print-text-accent">
                {edu.institution}
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1] print-text-primary">
                {t(edu.program, lang)}
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:pt-0 lg:pl-7">
              <p className="text-sm leading-relaxed text-[#94A3B8] print-text-secondary">
                {t(edu.focus, lang)}
              </p>
              <ul className="mt-4 space-y-2.5">
                {edu.highlights[lang].map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1] print-text-primary"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
