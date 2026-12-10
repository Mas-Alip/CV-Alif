import { motion } from 'motion/react';
import { Award, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface OrganizationsAndCertsSectionProps {
  lang: Language;
}

export function OrganizationsAndCertsSection({
  lang,
}: OrganizationsAndCertsSectionProps) {
  const featuredCert = PROFILE_DATA.certifications.find((cert) => cert.featured);
  const regularCerts = PROFILE_DATA.certifications.filter((cert) => !cert.featured);

  return (
    <section
      id="credentials"
      className="border-b border-white/[0.08] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-[#38BDF8]">
            {t(PROFILE_DATA.sections.credentials.kicker, lang)}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {t(PROFILE_DATA.sections.credentials.title, lang)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {t(PROFILE_DATA.sections.credentials.subtitle, lang)}
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Bento Card: Organizations */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  {t(PROFILE_DATA.sections.credentials.orgCardTitle, lang)}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#38BDF8]">
                {PROFILE_DATA.organizations.length}
              </span>
            </div>

            <div className="mt-5 space-y-5">
              {PROFILE_DATA.organizations.map((org) => (
                <article
                  key={org.id}
                  className="rounded-xl border border-white/[0.07] bg-[#0B0F19]/60 p-4 transition-colors hover:border-[#38BDF8]/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#38BDF8]">
                      {org.code}
                    </span>
                    <span className="font-mono text-[#94A3B8]">{org.period}</span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-[#F8FAFC]">
                    {org.organization}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-[#10B981]">
                    {t(org.role, lang)}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {t(org.description, lang)}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Right Bento Card: Certifications & BNSP Featured Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  {t(PROFILE_DATA.sections.credentials.certCardTitle, lang)}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#10B981]">
                {PROFILE_DATA.certifications.length}
              </span>
            </div>

            {featuredCert && (
              <div className="mt-5 rounded-xl border border-[#10B981]/45 bg-gradient-to-br from-[#10B981]/15 via-[#0B0F19]/80 to-[#0B0F19] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-3 py-1 font-mono text-[11px] font-bold text-[#042F2E]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {featuredCert.badgeLabel
                        ? t(featuredCert.badgeLabel, lang)
                        : 'Verified'}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-[#34D399]">
                    {featuredCert.year}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-bold text-[#F8FAFC] sm:text-lg">
                  {t(featuredCert.title, lang)}
                </h4>
                <p className="mt-1 text-xs text-[#CBD5E1]">{featuredCert.issuer}</p>
              </div>
            )}

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {regularCerts.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-start gap-2.5 rounded-lg border border-white/[0.07] bg-[#0B0F19]/60 p-3.5 transition-colors hover:border-[#10B981]/35"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#F8FAFC]">
                      {t(cert.title, lang)}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                      <span>{cert.issuer}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#38BDF8]">{cert.year}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
