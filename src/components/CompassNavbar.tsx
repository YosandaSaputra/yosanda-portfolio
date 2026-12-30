import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe } from 'lucide-react';
import type { Language, UILabels } from '../data/portfolio';

export type NavSectionId = 'home' | 'about' | 'portfolio' | 'contact';

interface CompassNavbarProps {
  activeSection: NavSectionId;
  isLightSurface: boolean;
  lang: Language;
  labels: UILabels['nav'];
  onNavigate: (id: NavSectionId) => void;
  onChangeLang: (lang: Language) => void;
}

export function CompassNavbar({
  activeSection,
  isLightSurface,
  lang,
  labels,
  onNavigate,
  onChangeLang,
}: CompassNavbarProps) {
  const { scrollYProgress } = useScroll();
  const needleRotation = useTransform(scrollYProgress, [0, 1], [-35, 325]);

  const navItems: { id: NavSectionId; label: string }[] = [
    { id: 'home', label: labels.home },
    { id: 'about', label: labels.about },
    { id: 'portfolio', label: labels.portfolio },
    { id: 'contact', label: labels.contact },
  ];

  const pillSurfaceClass = isLightSurface
    ? 'bg-[#F5F3EC]/90 border-[#13221B]/14 shadow-[0_10px_30px_rgba(19,34,27,0.12)]'
    : 'bg-[#0E1B15]/84 border-[#F4F1EA]/14 shadow-[0_12px_34px_rgba(0,0,0,0.45)]';

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-2 min-[380px]:px-3 sm:px-6 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between md:justify-center relative gap-1.5 sm:gap-2">
        {/* Center Navigation Pill */}
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto relative flex items-center gap-0 min-[380px]:gap-0.5 sm:gap-1 p-1 sm:p-1.5 rounded-full border backdrop-blur-md transition-colors duration-500 ${pillSurfaceClass}`}
        >
          {/* Live Compass Dial Indicator */}
          <div
            aria-hidden="true"
            title="Scroll Azimuth Compass"
            className={`hidden xs:flex sm:flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full mr-0.5 border transition-colors duration-500 ${
              isLightSurface
                ? 'bg-[#13221B]/6 border-[#13221B]/12 text-[#1E4D3B]'
                : 'bg-[#F4F1EA]/6 border-[#F4F1EA]/12 text-[#499F78]'
            }`}
          >
            <motion.svg
              style={{ rotate: needleRotation }}
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <path d="M12 4.5L14.1 12L12 10.6L9.9 12L12 4.5Z" fill="#D97736" />
              <path
                d="M12 19.5L9.9 12L12 13.4L14.1 12L12 19.5Z"
                fill="currentColor"
                fillOpacity="0.7"
              />
            </motion.svg>
          </div>

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative px-1.5 min-[360px]:px-2.5 sm:px-5 py-1.5 rounded-full text-[10px] min-[360px]:text-[11px] sm:text-sm font-medium whitespace-nowrap transition-colors duration-200 active:scale-95 touch-manipulation cursor-pointer ${
                  isActive
                    ? 'text-[#F4F1EA]'
                    : isLightSurface
                      ? 'text-[#2C3F35] hover:text-[#13221B]'
                      : 'text-[#B5C4BC] hover:text-[#F4F1EA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="compass-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#2D6A4F] shadow-[0_4px_14px_rgba(45,106,79,0.45)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Top-Right Language Switcher (EN / ID) */}
        <div
          role="group"
          aria-label="Language switcher"
          className={`pointer-events-auto md:absolute md:right-0 flex items-center gap-0.5 p-1 rounded-full border backdrop-blur-md transition-colors duration-500 ${pillSurfaceClass}`}
        >
          <Globe
            aria-hidden="true"
            className={`hidden sm:block w-3.5 h-3.5 ml-2 mr-1 ${
              isLightSurface ? 'text-[#485B51]' : 'text-[#9FB0A6]'
            }`}
          />
          {(['en', 'id'] as const).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                aria-pressed={active}
                className={`relative px-1.5 min-[360px]:px-2.5 sm:px-3 py-1 rounded-full text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold uppercase tracking-wide transition-colors active:scale-95 touch-manipulation cursor-pointer ${
                  active
                    ? 'text-[#F4F1EA]'
                    : isLightSurface
                      ? 'text-[#394D43] hover:text-[#13221B]'
                      : 'text-[#A8B8AF] hover:text-[#F4F1EA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lang-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D97736]"
                  />
                )}
                <span className="relative z-10">{code.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
