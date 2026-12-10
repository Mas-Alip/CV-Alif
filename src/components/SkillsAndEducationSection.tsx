import { motion } from 'motion/react';
import { Award, Calculator, Code2, Cpu, GraduationCap, ShieldCheck } from 'lucide-react';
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
  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        {/* Education History Bento Block */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium text-[#38BDF8]">
            {t(PROFILE_DATA.sections.education.kicker, lang)}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {t(PROFILE_DATA.sections.education.title, lang)}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROFILE_DATA.education.map((edu, idx) => (
              <article
                key={edu.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#10B981]/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-mono font-semibold text-[#38BDF8]">
                      <GraduationCap className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                      <span>{edu.code}</span>
                    </span>
                    <span className="font-mono text-[#94A3B8]">{t(edu.period, lang)}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#F8FAFC]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                    {t(edu.program, lang)}
                  </p>
                  <p className="mt-2 font-mono text-xs font-semibold text-[#10B981] tabular-nums">
                    {t(edu.scoreHighlight, lang)}
                  </p>
                </div>

                <p
                  className={`mt-4 border-t border-white/[0.08] pt-4 text-sm leading-relaxed text-[#94A3B8] ${
                    idx === 1 ? 'font-medium text-[#CBD5E1]' : ''
                  }`}
                >
                  {t(edu.details, lang)}
                </p>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Technical Proficiency + Soft Skills Bento Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#38BDF8]">
              {t(PROFILE_DATA.sections.skills.kicker, lang)}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t(PROFILE_DATA.sections.skills.title, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {t(PROFILE_DATA.sections.skills.subtitle, lang)}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Technical Proficiency Bars */}
            <div className="rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-7">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  {t(PROFILE_DATA.sections.skills.technicalTitle, lang)}
                </h3>
                <span className="font-mono text-xs text-[#38BDF8]">
                  {PROFILE_DATA.technicalSkills.length}{' '}
                  {lang === 'id' ? 'Kompetensi' : 'Core Areas'}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {PROFILE_DATA.technicalSkills.map((skill) => (
                  <div key={skill.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#F8FAFC]">
                        {t(skill.name, lang)}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#10B981]">
                        {t(skill.levelLabel, lang)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">{t(skill.detail, lang)}</p>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0B0F19]"
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#38BDF8]"
                        style={{ width: `${skill.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills & BNSP Highlight Card */}
            <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                  <h3 className="text-lg font-bold text-[#F8FAFC]">
                    {t(PROFILE_DATA.sections.skills.softSkillsTitle, lang)}
                  </h3>
                  <Award className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {PROFILE_DATA.softSkills.map((trait) => (
                    <span
                      key={trait.id}
                      className="inline-flex items-center rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-semibold text-[#34D399]"
                    >
                      {t(trait, lang)}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#10B981]/30 bg-[#0B0F19]/80 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#10B981]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'id' ? 'Lisensi Kompetensi Nasional' : 'National Competency License'}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#F8FAFC]">
                  {t(PROFILE_DATA.certifications[0].title, lang)}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {PROFILE_DATA.certifications[0].issuer}
                </p>
              </div>
            </div>
          </div>

          {/* 3-Pillar Specialization Grid */}
          <h3 className="mt-10 text-sm font-semibold text-[#94A3B8]">
            {t(PROFILE_DATA.sections.skills.pillarsTitle, lang)}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md transition-colors duration-200 hover:border-[#10B981]/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isCyan ? 'text-[#38BDF8]' : 'text-[#10B981]'
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <Icon
                      className={`h-5 w-5 ${isCyan ? 'text-[#38BDF8]' : 'text-[#10B981]'}`}
                      aria-hidden="true"
                    />
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-[#F8FAFC]">
                    {t(pillar.title, lang)}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {t(pillar.subtitle, lang)}
                  </p>

                  <ul className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.08]">
                    {pillar.skills.map((skill) => (
                      <li
                        key={skill.name.en}
                        className="flex flex-col gap-0.5 py-3 first:pt-3.5 last:pb-0"
                      >
                        <span className="text-sm font-semibold text-[#F8FAFC]">
                          {t(skill.name, lang)}
                        </span>
                        <span className="font-mono text-xs text-[#94A3B8]">
                          {t(skill.level, lang)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
