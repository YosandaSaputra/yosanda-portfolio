import { motion } from 'framer-motion';
import { Compass, PenTool, Clapperboard, Mic, ArrowUpRight } from 'lucide-react';
import type { ProjectDiscipline, ProjectItem, UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

interface DisciplineWayfinderProps {
  labels: UILabels['wayfinder'];
  projects: ProjectItem[];
  onSelectDiscipline: (discipline: ProjectDiscipline) => void;
}

interface TrackDef {
  index: string;
  discipline: Exclude<ProjectDiscipline, 'all'>;
  title: string;
  subtitle: string;
  accent: string;
  icon: typeof Compass;
}

export function DisciplineWayfinder({
  labels,
  projects,
  onSelectDiscipline,
}: DisciplineWayfinderProps) {
  const isMobile = useIsMobile();
  const { ref: mobileRef, inView: mobileInView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: '0px',
  });

  const tracks: TrackDef[] = [
    {
      index: '01',
      discipline: 'geospatial',
      title: labels.geospatialTitle,
      subtitle: labels.geospatialSub,
      accent: '#499F78',
      icon: Compass,
    },
    {
      index: '02',
      discipline: 'visual',
      title: labels.visualTitle,
      subtitle: labels.visualSub,
      accent: '#E0B451',
      icon: PenTool,
    },
    {
      index: '03',
      discipline: 'video',
      title: labels.videoTitle,
      subtitle: labels.videoSub,
      accent: '#D97736',
      icon: Clapperboard,
    },
    {
      index: '04',
      discipline: 'speaking',
      title: labels.speakingTitle,
      subtitle: labels.speakingSub,
      accent: '#76C7A3',
      icon: Mic,
    },
  ];

  const getCount = (discipline: Exclude<ProjectDiscipline, 'all'>) => {
    if (discipline === 'visual') {
      return projects.filter(
        (p) => p.disciplines.includes('visual') || p.disciplines.includes('product')
      ).length;
    }
    return projects.filter((p) => p.disciplines.includes(discipline)).length;
  };

  return (
    <section
      aria-label={labels.eyebrow}
      className="relative z-20 bg-[#0B1410] border-y border-[#F4F1EA]/10 py-6 sm:py-9 px-4 sm:px-8 overflow-hidden"
    >
      {/* Subtle topographic horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#499F78]/45 to-transparent"
      />

      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#499F78] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#499F78]" />
            </span>
            <span className="font-mono-tech text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#9FB0A6]">
              {labels.eyebrow}
            </span>
          </div>
          <span className="font-mono-tech text-[10.5px] sm:text-xs text-[#6F8479]">
            {labels.hint}
          </span>
        </div>

        <div
          ref={isMobile ? mobileRef : undefined}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4"
        >
          {tracks.map((track, idx) => {
            const Icon = track.icon;
            const count = getCount(track.discipline);

            const cardInner = (
              <>
                {/* Top animated hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  style={{ backgroundColor: track.accent }}
                />

                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span
                      className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#0B1410] border border-[#F4F1EA]/12 flex items-center justify-center transition-colors duration-200 group-hover:border-[#F4F1EA]/25"
                      style={{ color: track.accent }}
                    >
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold text-[#7E9287]">
                      {track.index}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="whitespace-nowrap font-mono-tech text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full bg-[#0B1410]/90 border border-[#F4F1EA]/10 text-[#C2CFC7]">
                      {labels.worksCount(count)}
                    </span>
                    <span className="hidden sm:flex w-6 h-6 rounded-full bg-[#0B1410]/70 border border-[#F4F1EA]/12 items-center justify-center text-[#9FB0A6] group-hover:text-[#F4F1EA] group-hover:border-[#D97736] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>

                <div className="mt-3 sm:mt-4 space-y-1">
                  <h3 className="font-bold text-[13px] sm:text-[15px] tracking-[-0.015em] text-[#F4F1EA] group-hover:text-white leading-snug">
                    {track.title}
                  </h3>
                  <p className="font-mono-tech text-[10.5px] sm:text-[11px] text-[#8FA398] leading-snug line-clamp-2">
                    {track.subtitle}
                  </p>
                </div>
              </>
            );

            if (isMobile) {
              return (
                <button
                  key={track.discipline}
                  type="button"
                  onClick={() => onSelectDiscipline(track.discipline)}
                  style={{
                    transition: `transform 520ms cubic-bezier(0.22,1,0.36,1) ${idx * 65}ms, opacity 440ms ease-out ${idx * 65}ms, border-color 200ms ease`,
                    opacity: mobileInView ? 1 : 0,
                    transform: mobileInView
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 14px, 0)',
                  }}
                  className="group relative overflow-hidden text-left rounded-2xl bg-[#111E18]/90 border border-[#F4F1EA]/10 hover:border-[#499F78]/50 p-3.5 flex flex-col justify-between active:scale-[0.97] touch-manipulation cursor-pointer transform-gpu"
                >
                  {cardInner}
                </button>
              );
            }

            return (
              <motion.button
                key={track.discipline}
                type="button"
                onClick={() => onSelectDiscipline(track.discipline)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                className="group relative overflow-hidden text-left rounded-2xl bg-[#111E18]/85 hover:bg-[#14251D] border border-[#F4F1EA]/10 hover:border-[#499F78]/45 p-4 sm:p-5 flex flex-col justify-between shadow-[0_12px_28px_rgba(0,0,0,0.28)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.42)] transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer"
              >
                {cardInner}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
