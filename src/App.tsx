import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndEducationSection } from './components/SkillsAndEducationSection';
import { PROFILE_DATA, type Language } from './data/profileData';

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
      setCopiedField(null);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopy = async (value: string, field: 'email' | 'whatsapp') => {
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = value;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copied = false;
      }
    }

    const label = field === 'email' ? 'Email' : 'WhatsApp';
    if (copied) {
      setCopiedField(field);
      setToastMessage(
        lang === 'id'
          ? `${label} (${value}) berhasil disalin ke clipboard.`
          : `${label} (${value}) copied to clipboard.`
      );
    } else {
      setToastMessage(
        lang === 'id'
          ? `Salin manual: ${value}`
          : `Please copy manually: ${value}`
      );
    }
  };

  const handlePrintCv = () => {
    window.print();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="print-root min-h-screen bg-[#0B0F19] text-[#F8FAFC]">
        {/* Print-only Executive CV Document Header */}
        <div className="print-only hidden border-b-2 border-slate-800 pb-4 mb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-2xl font-bold text-slate-900">{PROFILE_DATA.fullName}</h1>
            <span className="font-mono text-xs text-slate-600">{PROFILE_DATA.location}</span>
          </div>
          <p className="mt-1 font-mono text-xs font-semibold text-emerald-800">
            {PROFILE_DATA.headline}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10pt] text-slate-700">
            <span>{PROFILE_DATA.contact.email}</span>
            <span>·</span>
            <span>{PROFILE_DATA.contact.whatsappDisplay}</span>
            <span>·</span>
            <span>{PROFILE_DATA.contact.githubHandle}</span>
          </div>
        </div>

        <Navbar lang={lang} onToggleLang={setLang} onPrintCv={handlePrintCv} />

        <main>
          <HeroSection lang={lang} />
          <ExperienceSection lang={lang} />
          <ProjectsSection lang={lang} />
          <SkillsAndEducationSection lang={lang} />
          <ContactSection
            lang={lang}
            copiedField={copiedField}
            onCopy={handleCopy}
            onPrintCv={handlePrintCv}
          />
        </main>

        {/* Subtle Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-lg border border-[#10B981]/40 bg-[#111827]/95 px-4 py-3 text-xs font-medium text-[#F8FAFC] shadow-xl backdrop-blur-md sm:right-6 sm:bottom-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
