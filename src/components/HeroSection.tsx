import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowDownRight, Mail, MapPin, Monitor } from 'lucide-react';
import { PROFILE_DATA, type Language, type MetricItem } from '../data/profileData';
import { formatMetricValue, t } from '../utils/portfolioUtils';

interface HeroSectionProps {
  lang: Language;
}

function AnimatedMetricCard({
  metric,
  lang,
  index,
}: {
  metric: MetricItem;
  lang: Language;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(metric.value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(metric.value);
      hasAnimated.current = true;
      return;
    }

    hasAnimated.current = true;
    const duration = 750;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * metric.value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, metric.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="print-surface print-break-inside-avoid rounded-xl border border-white/[0.08] bg-[#111827]/90 p-5 backdrop-blur-md transition-colors duration-200 hover:border-[#10B981]/40"
    >
      <div className="font-mono text-2xl font-bold tracking-tight text-[#10B981] tabular-nums sm:text-3xl print-text-accent">
        {formatMetricValue(displayValue, metric.suffix, metric.id)}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-[#F8FAFC] print-text-primary">
        {t(metric.label, lang)}
      </div>
      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] print-text-secondary">
        {t(metric.detail, lang)}
      </p>
    </motion.div>
  );
}

export function HeroSection({ lang }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="print-compact-section border-b border-white/[0.08] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="no-print mb-5 inline-flex items-center gap-2.5 rounded-lg border border-[#10B981]/25 bg-[#10B981]/10 px-3.5 py-1.5 text-xs font-medium text-[#34D399]">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <span>{t(PROFILE_DATA.availability, lang)}</span>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#94A3B8] print-text-secondary">
                <span className="font-mono font-semibold text-[#38BDF8] print-text-accent">
                  {PROFILE_DATA.fullName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  {PROFILE_DATA.location}
                </span>
              </div>

              <h1 className="text-balance text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] print-text-primary">
                {t(PROFILE_DATA.hero.titlePrefix, lang)}{' '}
                <span className="bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#38BDF8] bg-clip-text text-transparent print-text-accent">
                  {t(PROFILE_DATA.hero.titleHighlight, lang)}
                </span>
              </h1>

              <p className="mt-4 font-mono text-xs font-medium leading-relaxed text-[#38BDF8] sm:text-sm print-text-secondary">
                {PROFILE_DATA.headline}
              </p>

              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#94A3B8] print-text-secondary">
                {t(PROFILE_DATA.hero.summary, lang)}
              </p>
            </div>

            <div className="no-print mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#042F2E] transition-all duration-150 hover:bg-[#34D399] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <span>{t(PROFILE_DATA.hero.primaryCta, lang)}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111827]/90 px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-all duration-150 hover:border-[#10B981]/50 hover:bg-[#1E293B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>{t(PROFILE_DATA.hero.secondaryCta, lang)}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="no-print lg:col-span-5"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827] lg:min-h-[340px]">
              {!imageError ? (
                <img
                  src={PROFILE_DATA.heroImage}
                  alt={
                    lang === 'id'
                      ? 'Ruang kerja analisis keuangan, rekonsiliasi, dan pengembangan IoT Alif Adji Shaputra'
                      : 'Alif Adji Shaputra financial reconciliation, automation, and IoT engineering workstation'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#0B0F19] via-[#111827] to-[#064E3B]/40 p-6 text-center">
                  <Monitor className="mb-3 h-10 w-10 text-[#10B981]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#F8FAFC]">{PROFILE_DATA.displayName}</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {t(PROFILE_DATA.hero.workspaceCaption, lang)}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-[#0B0F19]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="text-xs font-medium text-[#94A3B8]">
                  {t(PROFILE_DATA.hero.workspaceCaption, lang)}
                </div>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#F8FAFC]">
                    {t(PROFILE_DATA.availabilityShort, lang)}
                  </span>
                  <span className="font-mono text-xs text-[#38BDF8]">
                    Pemalang, ID
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-10">
          {PROFILE_DATA.metrics.map((metric, idx) => (
            <AnimatedMetricCard key={metric.id} metric={metric} lang={lang} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
