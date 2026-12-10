import { useState } from 'react';
import { Printer, Menu, X } from 'lucide-react';
import { PROFILE_DATA, type Language } from '../data/profileData';
import { t } from '../utils/portfolioUtils';

interface NavbarProps {
  lang: Language;
  onToggleLang: (nextLang: Language) => void;
  onPrintCv: () => void;
}

export function Navbar({ lang, onToggleLang, onPrintCv }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: t(PROFILE_DATA.nav.about, lang) },
    { href: '#experience', label: t(PROFILE_DATA.nav.experience, lang) },
    { href: '#projects', label: t(PROFILE_DATA.nav.projects, lang) },
    { href: '#credentials', label: t(PROFILE_DATA.nav.credentials, lang) },
    { href: '#skills', label: t(PROFILE_DATA.nav.skills, lang) },
    { href: '#contact', label: t(PROFILE_DATA.nav.contact, lang) },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0F19]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6">
        <a
          href="#about"
          className="font-sans text-xl font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981]"
        >
          {PROFILE_DATA.monogram}
        </a>

        <nav
          aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}
          className="hidden items-center gap-5 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10B981]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={lang === 'id' ? 'Pilih bahasa' : 'Select language'}
            className="flex items-center rounded-lg border border-white/[0.08] bg-[#111827] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLang('id')}
              aria-pressed={lang === 'id'}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#10B981] text-[#042F2E]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#10B981] text-[#042F2E]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onPrintCv}
            className="hidden items-center gap-2 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-semibold text-[#042F2E] transition-all duration-150 hover:bg-[#34D399] whitespace-nowrap shrink-0 cursor-pointer sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(PROFILE_DATA.nav.downloadCv, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : lang === 'id'
                  ? 'Buka menu navigasi'
                  : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111827] text-[#F8FAFC] transition-colors hover:border-white/20 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0F19]/95 px-4 py-4 md:hidden">
          <nav
            aria-label={lang === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
            className="flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-[#111827] hover:text-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onPrintCv();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-[#042F2E] transition-colors hover:bg-[#34D399] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t(PROFILE_DATA.nav.downloadCv, lang)}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
