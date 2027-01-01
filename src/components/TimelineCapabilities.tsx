import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Layers, Trees, PenTool, Clapperboard, Mic, ChevronDown, ChevronUp } from 'lucide-react';
import type {
  EducationItem,
  ExperienceItem,
  CapabilityGroup,
  UILabels,
} from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

const CAPABILITY_ICONS = [Layers, PenTool, Clapperboard, Mic, Trees];

interface TimelineCapabilitiesProps {
  labels: UILabels['timeline'];
  education: EducationItem[];
  experiences: ExperienceItem[];
  capabilities: CapabilityGroup[];
}

export function TimelineCapabilities({
  labels,
  education,
  experiences,
  capabilities,
}: TimelineCapabilitiesProps) {
  const isMobile = useIsMobile();
  const { ref: eduRef, inView: eduInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px',
  });
  const { ref: expRef, inView: expInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.06,
    rootMargin: '0px',
  });
  const { ref: capRef, inView: capInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '0px',
  });
  const [showAllMobileExp, setShowAllMobileExp] = useState(false);
  const [activeCapability, setActiveCapability] = useState<number | null>(null);

  return (
    <section className="relative bg-[#0B1410] py-12 sm:py-24 px-4 sm:px-8 border-t border-[#F4F1EA]/8">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-20">
        {/* Split Education & Experience Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <GraduationCap className="w-5 h-5 text-[#499F78]" />
              <h3 className="font-extrabold text-xl sm:text-3xl tracking-[-0.03em] text-[#F4F1EA]">
                {labels.education}
              </h3>
            </div>

            <div
              ref={isMobile ? eduRef : undefined}
              className="relative pl-5 space-y-4 sm:space-y-6 before:content-[''] before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-px before:bg-[#F4F1EA]/15"
            >
              {education.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={isMobile ? false : { opacity: 0, y: 18 }}
                  whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  style={
                    isMobile
                      ? {
                          transition: `transform 560ms cubic-bezier(0.22,1,0.36,1) ${idx * 85}ms, opacity 480ms ease-out ${idx * 85}ms`,
                          opacity: eduInView ? 1 : 0,
                          transform: eduInView
                            ? 'translate3d(0, 0, 0)'
                            : 'translate3d(0, 18px, 0)',
                        }
                      : undefined
                  }
                  className="relative rounded-2xl bg-[#111E18]/90 border border-[#F4F1EA]/10 p-4 sm:p-5 hover:border-[#499F78]/40 transition-colors"
                >
                  <span className="absolute -left-[25px] top-6 w-5 h-5 rounded-full bg-[#0B1410] border-2 border-[#499F78] flex items-center justify-center font-mono-tech text-[10px] font-semibold text-[#F4F1EA]">
                    {edu.id}
                  </span>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="font-bold text-base sm:text-lg text-[#F4F1EA]">
                      {edu.institution}
                    </h4>
                    <span className="font-mono-tech text-xs text-[#D97736]">{edu.period}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#499F78]">{edu.degree}</p>
                  <p className="font-mono-tech text-xs text-[#9FB0A6] mt-0.5 mb-2.5">
                    {edu.faculty} ({edu.level})
                  </p>
                  <p className="text-sm leading-relaxed text-[#C2CFC7]">{edu.highlights}</p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Experience Column (Scrollable Interactive Rail) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Compass className="w-5 h-5 text-[#D97736]" />
                <h3 className="font-extrabold text-xl sm:text-3xl tracking-[-0.03em] text-[#F4F1EA]">
                  {labels.experience}
                </h3>
              </div>
              <span className="hidden lg:inline font-mono-tech text-xs text-[#9FB0A6]">
                {labels.rolesCount(experiences.length)}
              </span>
            </div>

            <div className="relative">
              <div
                ref={isMobile ? expRef : undefined}
                className="timeline-scroll lg:max-h-[430px] lg:overflow-y-auto lg:pr-3 space-y-3 sm:space-y-4"
              >
                {experiences.map((exp, idx) => (
                  <article
                    key={exp.id}
                    style={
                      isMobile
                        ? {
                            transition: `transform 520ms cubic-bezier(0.22,1,0.36,1) ${Math.min(idx, 4) * 65}ms, opacity 440ms ease-out ${Math.min(idx, 4) * 65}ms`,
                            opacity: expInView ? 1 : 0,
                            transform: expInView
                              ? 'translate3d(0, 0, 0)'
                              : 'translate3d(0, 16px, 0)',
                          }
                        : undefined
                    }
                    className={`group rounded-2xl bg-[#111E18]/85 border border-[#F4F1EA]/10 hover:border-[#499F78]/45 p-3.5 sm:p-5 transition-colors transform-gpu ${
                      !showAllMobileExp && idx >= 3 ? 'hidden lg:block' : 'block'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#192C23] border border-[#499F78]/40 flex items-center justify-center font-mono-tech text-[11px] font-semibold text-[#F4F1EA] group-hover:bg-[#2D6A4F] transition-colors">
                        {exp.id}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-bold text-sm sm:text-base text-[#F4F1EA]">
                            {exp.role}
                          </h4>
                          <span className="font-mono-tech text-[11px] text-[#D97736]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[#499F78] mt-0.5">
                          {exp.organization}
                        </p>
                        <p className="font-mono-tech text-[11px] text-[#8FA398] mt-0.5">
                          {exp.unit} — {exp.category}
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#C2CFC7] mt-2">
                          {exp.summary}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0B1410] to-transparent" />

              {experiences.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllMobileExp((prev) => !prev)}
                  className="lg:hidden mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111E18] border border-[#499F78]/40 text-xs font-semibold text-[#F4F1EA] active:scale-[0.98] transition-all touch-manipulation cursor-pointer"
                >
                  <span>
                    {showAllMobileExp
                      ? labels.showLessRoles
                      : labels.showAllRoles(experiences.length)}
                  </span>
                  {showAllMobileExp ? (
                    <ChevronUp className="w-4 h-4 text-[#D97736]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#D97736]" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Core Capabilities Matrix */}
        <div className="pt-2 sm:pt-4 space-y-5 sm:space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 sm:gap-4 border-b border-[#F4F1EA]/10 pb-4 sm:pb-5">
            <h3 className="font-extrabold text-xl sm:text-3xl tracking-[-0.03em] text-[#F4F1EA]">
              {labels.capabilities}
            </h3>
            <p className="text-xs sm:text-sm text-[#9FB0A6] max-w-md">{labels.capabilitiesSub}</p>
          </div>

          <div
            ref={isMobile ? capRef : undefined}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-5"
          >
            {capabilities.map((group, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              const desktopSpan =
                capabilities.length === 5
                  ? idx < 3
                    ? 'lg:col-span-2'
                    : 'lg:col-span-3'
                  : 'lg:col-span-2';
              if (!isMobile) {
                return (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    whileHover={{
                      y: -8,
                      scale: 1.02,
                      transition: { type: 'spring', stiffness: 360, damping: 22 },
                    }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                    }}
                    className={`group relative overflow-hidden ${desktopSpan} rounded-2xl bg-[#111E18]/85 hover:bg-[#14261E] border border-[#F4F1EA]/10 hover:border-[#499F78]/65 shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:shadow-[0_24px_50px_rgba(73,159,120,0.2)] transition-[background-color,border-color,box-shadow] duration-250 p-6 flex flex-col justify-between gap-5 will-change-transform`}
                  >
                    {/* Cursor-tracking emerald spotlight glow */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(280px circle at var(--mx, 50%) var(--my, 35%), rgba(73,159,120,0.18), transparent 70%)',
                      }}
                    />

                    {/* Top pop-up highlight line */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 bg-gradient-to-r from-[#499F78] via-[#D97736] to-[#499F78] transition-transform duration-300 ease-out"
                    />

                    <div className="relative z-10 space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1A2E24] group-hover:bg-[#2D6A4F] border border-[#499F78]/35 group-hover:border-[#499F78] flex items-center justify-center text-[#499F78] group-hover:text-[#F4F1EA] group-hover:scale-110 transition-all duration-250">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-lg text-[#F4F1EA] group-hover:text-white transition-colors">
                        {group.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#A8B8AF] group-hover:text-[#C8D6CE] transition-colors">
                        {group.summary}
                      </p>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-2 pt-2 border-t border-[#F4F1EA]/8 group-hover:border-[#499F78]/25 transition-colors">
                      {group.tools.map((tool) => (
                        <span
                          key={tool}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[#0B1410] border border-[#F4F1EA]/12 group-hover:border-[#499F78]/40 text-[#D5DFD8] group-hover:text-[#F4F1EA] transition-colors"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              }

              const isSelected = activeCapability === idx;
              return (
                <div
                  key={group.title}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveCapability((prev) => (prev === idx ? null : idx))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCapability((prev) => (prev === idx ? null : idx));
                    }
                  }}
                  style={{
                    transition: `transform 580ms cubic-bezier(0.22,1,0.36,1) ${idx * 70}ms, opacity 480ms ease-out ${idx * 70}ms, border-color 200ms ease`,
                    opacity: capInView ? 1 : 0,
                    transform: !capInView
                      ? 'translate3d(0, 20px, 0) scale(0.97)'
                      : isSelected
                        ? 'translate3d(0, -4px, 0) scale(1.015)'
                        : 'translate3d(0, 0, 0) scale(1)',
                  }}
                  className={`rounded-2xl bg-[#111E18]/88 border p-4 flex flex-col justify-between gap-3 active:scale-[0.985] touch-manipulation cursor-pointer select-none transform-gpu ${
                    isSelected
                      ? 'border-[#499F78]/75 shadow-[0_14px_30px_rgba(73,159,120,0.2)]'
                      : 'border-[#F4F1EA]/10'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`shrink-0 w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#2D6A4F] border-[#499F78] text-[#F4F1EA]'
                            : 'bg-[#1A2E24] border-[#499F78]/35 text-[#499F78]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-base text-[#F4F1EA] leading-snug">
                        {group.title}
                      </h4>
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#A8B8AF]">{group.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#F4F1EA]/8">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`font-mono-tech text-[10.5px] px-2 py-0.5 rounded-md bg-[#0B1410] border transition-colors ${
                          isSelected
                            ? 'border-[#499F78]/45 text-[#F4F1EA]'
                            : 'border-[#F4F1EA]/12 text-[#D5DFD8]'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
