import type { Language, ProjectCategory, ProjectItem } from '../data/profileData';

/**
 * Filter projects strictly by selected category.
 */
export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Count projects per filter tab so filter buttons display accurate counts.
 */
export function getCategoryCounts(
  projects: readonly ProjectItem[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    all: projects.length,
    web: 0,
    automation: 0,
    iot: 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

/**
 * Format an animated counter value cleanly with tabular suffix.
 */
export function formatMetricValue(currentValue: number, suffix: string, metricId?: string): string {
  const safeValue = Math.max(0, Math.round(currentValue));
  if (metricId === 'gpa') {
    return (safeValue / 100).toFixed(2);
  }
  return `${safeValue}${suffix}`;
}

/**
 * Build a safe WhatsApp chat URL from digits-only or formatted phone input.
 */
export function buildWhatsAppUrl(phoneNumber: string, lang: Language): string {
  const digits = phoneNumber.replace(/\D/g, '');
  const greeting =
    lang === 'id'
      ? 'Halo Alif Adji, saya tertarik berdiskusi mengenai peluang kolaborasi atau rekrutmen.'
      : 'Hello Alif Adji, I would like to connect regarding a professional opportunity or collaboration.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`;
}

/**
 * Resolve bilingual string by active language.
 */
export function t(copy: { id: string; en: string }, lang: Language): string {
  return lang === 'en' ? copy.en : copy.id;
}
