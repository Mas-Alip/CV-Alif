import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface AtsPrintResumeProps {
  lang: Language;
}

export function AtsPrintResume({ lang }: AtsPrintResumeProps) {
  const isId = lang === 'id';

  return (
    <article
      aria-label={isId ? 'Dokumen CV Standar ATS' : 'ATS-Standard Resume Document'}
      className="print-only hidden bg-white text-black"
    >
      {/* 1. Header Nama & Kontak */}
      <header className="border-b-2 border-black pb-3">
        <h1 className="text-[18pt] font-bold tracking-tight text-black">
          {PROFILE_DATA.fullName}
        </h1>
        <p className="mt-0.5 text-[10pt] font-semibold text-neutral-800">
          {PROFILE_DATA.headline}
        </p>
        <p className="mt-1.5 text-[9.5pt] text-black">
          {PROFILE_DATA.location} | {PROFILE_DATA.contact.whatsappDisplay} |{' '}
          {PROFILE_DATA.contact.email} | {PROFILE_DATA.contact.githubHandle}
        </p>
      </header>

      {/* 2. Profil Personal */}
      <section className="mt-3.5">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Profil Personal' : 'Professional Profile'}
        </h2>
        <p className="mt-1.5 text-[9.5pt] leading-[1.42] text-black">
          {t(PROFILE_DATA.hero.summary, lang)}
        </p>
      </section>

      {/* 3. Pengalaman Kerja */}
      <section className="mt-3.5">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Pengalaman Kerja' : 'Work Experience'}
        </h2>
        <div className="mt-2 space-y-2.5">
          {PROFILE_DATA.experiences.map((exp) => (
            <div key={exp.id} className="print-break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10pt] font-bold text-black">
                  {exp.organization} — {t(exp.role, lang)}
                </h3>
                <span className="shrink-0 text-[9pt] font-semibold text-neutral-800">
                  {t(exp.period, lang)}
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.2pt] leading-[1.38] text-black">
                {exp.highlights[lang].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Riwayat Pendidikan */}
      <section className="mt-3.5">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Riwayat Pendidikan' : 'Education'}
        </h2>
        <div className="mt-2 space-y-2">
          {PROFILE_DATA.education.map((edu) => (
            <div key={edu.id} className="print-break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10pt] font-bold text-black">{edu.institution}</h3>
                <span className="shrink-0 text-[9pt] font-semibold text-neutral-800">
                  {t(edu.period, lang)}
                </span>
              </div>
              <p className="text-[9.3pt] font-medium text-black">
                {t(edu.program, lang)} — {t(edu.scoreHighlight, lang)}
              </p>
              <p className="text-[9pt] leading-[1.35] text-neutral-800">
                {t(edu.details, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Pengalaman Organisasi */}
      <section className="mt-3.5">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Pengalaman Organisasi' : 'Organizational Experience'}
        </h2>
        <div className="mt-2 space-y-1.5">
          {PROFILE_DATA.organizations.map((org) => (
            <div key={org.id} className="print-break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[9.8pt] font-bold text-black">
                  {org.organization} — {t(org.role, lang)}
                </h3>
                <span className="shrink-0 text-[9pt] font-semibold text-neutral-800">
                  {org.period}
                </span>
              </div>
              <p className="text-[9.1pt] leading-[1.35] text-black">
                {t(org.description, lang)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Sertifikat & Kompetensi */}
      <section className="mt-3.5 print-break-inside-avoid">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Sertifikat & Pelatihan' : 'Certifications & Training'}
        </h2>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[9.2pt] leading-[1.38] text-black">
          {PROFILE_DATA.certifications.map((cert) => (
            <li key={cert.id}>
              <span className="font-semibold">{t(cert.title, lang)}</span> — {cert.issuer} (
              {cert.year})
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Kemampuan & Kepribadian */}
      <section className="mt-3.5 print-break-inside-avoid">
        <h2 className="border-b border-neutral-400 pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-black">
          {isId ? 'Kemampuan Teknis & Kepribadian' : 'Skills & Personal Qualities'}
        </h2>
        <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[9.2pt] leading-[1.38] text-black">
          {PROFILE_DATA.technicalSkills.map((skill) => (
            <li key={skill.id}>
              <span className="font-semibold">{t(skill.name, lang)}</span> (
              {t(skill.levelLabel, lang)}): {t(skill.detail, lang)}
            </li>
          ))}
          <li>
            <span className="font-semibold">
              {isId ? 'Kepribadian & Etos Kerja' : 'Personal Qualities & Work Ethic'}:
            </span>{' '}
            {PROFILE_DATA.softSkills.map((trait) => t(trait, lang)).join(' · ')}
          </li>
        </ul>
      </section>
    </article>
  );
}
