import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, Github, Mail, MessageSquare, Printer } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { buildWhatsAppUrl, t } from '../utils/portfolioUtils';

interface ContactSectionProps {
  lang: Language;
  copiedField: 'email' | 'whatsapp' | null;
  onCopy: (value: string, field: 'email' | 'whatsapp') => void;
  onPrintCv: () => void;
}

export function ContactSection({
  lang,
  copiedField,
  onCopy,
  onPrintCv,
}: ContactSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(PROFILE_DATA.contact.whatsappNumber, lang);

  return (
    <>
      <section
        id="contact"
        className="print-compact-section py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="print-surface rounded-xl border border-white/[0.08] bg-[#111827]/90 p-6 backdrop-blur-md sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs font-medium text-[#38BDF8] print-text-accent">
                  {t(PROFILE_DATA.sections.contact.kicker, lang)}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl print-text-primary">
                  {t(PROFILE_DATA.sections.contact.title, lang)}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base print-text-secondary">
                  {t(PROFILE_DATA.sections.contact.subtitle, lang)}
                </p>

                <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE_DATA.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0B0F19] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#10B981]/50 hover:bg-[#1E293B]"
                  >
                    <Github className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>{t(PROFILE_DATA.sections.contact.openGithub, lang)}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={onPrintCv}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-[#042F2E] transition-colors hover:bg-[#34D399] cursor-pointer"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>{t(PROFILE_DATA.sections.contact.printCv, lang)}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                {/* Email Card */}
                <div className="print-surface rounded-xl border border-white/[0.08] bg-[#0B0F19]/80 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] print-text-secondary">
                      <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                      <span>Email</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#38BDF8] print-text-accent">
                      Direct
                    </span>
                  </div>
                  <a
                    href={`mailto:${PROFILE_DATA.contact.email}`}
                    className="mt-2.5 block truncate font-mono text-sm font-semibold text-[#F8FAFC] hover:text-[#10B981] print-text-primary"
                  >
                    {PROFILE_DATA.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(PROFILE_DATA.contact.email, 'email')}
                    className="no-print mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#111827] px-3 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#10B981]/50 hover:text-[#34D399] cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                        <span>{lang === 'id' ? 'Email Disalin' : 'Email Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                        <span>{t(PROFILE_DATA.sections.contact.copyEmail, lang)}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp Card */}
                <div className="rounded-xl border border-white/[0.08] bg-[#0B0F19]/80 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                      <MessageSquare className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      Pemalang · ID
                    </span>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 block truncate font-mono text-sm font-semibold text-[#F8FAFC] hover:text-[#10B981]"
                  >
                    {PROFILE_DATA.contact.whatsappDisplay}
                  </a>
                  <div className="no-print mt-4 grid grid-cols-2 gap-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#10B981] px-2.5 py-2 text-xs font-semibold text-[#042F2E] transition-colors hover:bg-[#34D399] whitespace-nowrap"
                    >
                      <span>{t(PROFILE_DATA.sections.contact.chatWhatsapp, lang)}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onCopy(PROFILE_DATA.contact.whatsappDisplay, 'whatsapp')
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111827] px-2.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#10B981]/50 hover:text-[#34D399] cursor-pointer whitespace-nowrap"
                    >
                      {copiedField === 'whatsapp' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                          <span>{lang === 'id' ? 'Disalin' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                          <span>{t(PROFILE_DATA.sections.contact.copyWhatsapp, lang)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="no-print border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-[1140px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#64748B] sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#94A3B8]">{PROFILE_DATA.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_DATA.location}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F8FAFC]"
            >
              {PROFILE_DATA.contact.whatsappDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE_DATA.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F8FAFC]"
            >
              {PROFILE_DATA.contact.githubHandle}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE_DATA.contact.email}`}
              className="transition-colors hover:text-[#F8FAFC]"
            >
              {PROFILE_DATA.contact.email}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
