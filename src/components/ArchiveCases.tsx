import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem, CredentialItem, UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

export type PortfolioTab = 'projects' | 'certificates' | 'honors';

interface ArchiveCasesProps {
  labels: UILabels['archive'];
  projects: ProjectItem[];
  credentials: CredentialItem[];
  onSelectTab: (tab: PortfolioTab) => void;
}

interface ArchiveFolderDef {
  tab: PortfolioTab;
  count: number;
  label: string;
  subtitle: string;
  accent: string;
  previews: string[];
}

export function ArchiveCases(props: ArchiveCasesProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileArchiveCases {...props} /> : <DesktopArchiveCases {...props} />;
}

function buildFolders({ labels, projects, credentials }: Omit<ArchiveCasesProps, 'onSelectTab'>): ArchiveFolderDef[] {
  const certificates = credentials.filter((c) => c.type === 'certificate');
  const honors = credentials.filter((c) => c.type === 'honor');

  return [
    {
      tab: 'projects',
      count: projects.length,
      label: labels.projectsLabel,
      subtitle: labels.projectsSub,
      accent: '#499F78',
      previews: [projects[1].cover, projects[2].cover, projects[0].cover],
    },
    {
      tab: 'certificates',
      count: certificates.length,
      label: labels.certsLabel,
      subtitle: labels.certsSub,
      accent: '#D97736',
      previews: [certificates[1].image, certificates[0].image],
    },
    {
      tab: 'honors',
      count: honors.length,
      label: labels.honorsLabel,
      subtitle: labels.honorsSub,
      accent: '#C9A23F',
      previews: [honors[1].image, honors[0].image],
    },
  ];
}

function MobileArchiveFolderCard({
  folder,
  folioTag,
  onSelect,
}: {
  folder: ArchiveFolderDef;
  folioTag: string;
  onSelect: () => void;
}) {
  const { ref, inView } = useInViewOnce<HTMLButtonElement>({
    threshold: 0.25,
    rootMargin: '0px 0px -20px 0px',
  });

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      className={`block w-full text-left pt-7 focus-visible:outline-none active:scale-[0.985] touch-manipulation cursor-pointer transform-gpu transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <div className="relative h-40 rounded-2xl bg-[#13231C] border border-[#F4F1EA]/12 shadow-[0_14px_34px_rgba(0,0,0,0.4)]">
        {/* Folder Tab */}
        <div className="absolute -top-5 left-0 h-6 w-24 rounded-t-xl bg-[#13231C] border-t border-x border-[#F4F1EA]/12 flex items-center px-2.5">
          <span
            className="w-1.5 h-1.5 rounded-full mr-1.5"
            style={{ backgroundColor: folder.accent }}
          />
          <span className="font-mono-tech text-[9.5px] font-semibold uppercase tracking-wider text-[#9FB0A6]">
            {folioTag}
          </span>
        </div>

        {/* GPU fan-out preview cards: rise & fan out cleanly when folder enters viewport */}
        <div className="pointer-events-none absolute inset-x-4 top-1 h-24">
          {folder.previews.map((src, idx) => {
            const total = folder.previews.length;
            const offsetX =
              total === 3 ? (idx - 1) * 20 : idx === 0 ? -16 : 16;
            const rot =
              total === 3 ? (idx - 1) * 6 : idx === 0 ? -5 : 5;
            const liftY =
              total === 3 ? (idx === 1 ? -24 : -15) : idx === 1 ? -22 : -14;

            return (
              <div
                key={src}
                className="absolute inset-x-5 top-0 h-24 rounded-xl overflow-hidden border border-[#F4F1EA]/24 bg-[#0B1410] shadow-[0_8px_18px_rgba(0,0,0,0.42)] transform-gpu will-change-transform transition-transform duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  zIndex: idx + 1,
                  transitionDelay: `${100 + idx * 65}ms`,
                  transform: inView
                    ? `translate3d(${offsetX}px, ${liftY}px, 0) rotate(${rot}deg) scale(1)`
                    : 'translate3d(0px, 10px, 0) rotate(0deg) scale(0.9)',
                }}
              >
                <img
                  src={src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            );
          })}
        </div>

        {/* Front Pocket */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[108px] z-20 rounded-2xl bg-gradient-to-b from-[#172A21]/96 to-[#0E1B15]/99 border-t border-[#F4F1EA]/16 px-4 py-3.5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-display font-extrabold text-2xl text-[#F4F1EA] leading-none">
                {folder.count}
              </span>
              <h4 className="font-bold text-sm text-[#F4F1EA] mt-0.5">
                {folder.label}
              </h4>
            </div>

            <span
              className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-500 delay-200 ${
                inView
                  ? 'bg-[#D97736]/18 border-[#D97736]/70 text-[#F4F1EA] scale-100'
                  : 'bg-[#0B1410]/75 border-[#F4F1EA]/16 text-[#9FB0A6] scale-90'
              }`}
            >
              <ArrowUpRight className="w-4 h-4 text-[#D97736]" />
            </span>
          </div>

          <p className="font-mono-tech text-[10.5px] text-[#9FB0A6] truncate">
            {folder.subtitle}
          </p>
        </div>
      </div>
    </button>
  );
}

/**
 * Mobile-native compact archive folio stack (<640px — identical on iOS & Android):
 * Proportioned cleanly for vertical phone screens with smooth GPU fan-out on enter
 * and instant 1-tap navigation.
 */
function MobileArchiveCases({
  labels,
  projects,
  credentials,
  onSelectTab,
}: ArchiveCasesProps) {
  const folders = buildFolders({ labels, projects, credentials });

  return (
    <section className="relative bg-topo-dark py-10 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {folders.map((folder) => (
          <MobileArchiveFolderCard
            key={folder.tab}
            folder={folder}
            folioTag={labels.folioTag}
            onSelect={() => onSelectTab(folder.tab)}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Exact original deploy (c2b8361) Desktop Archive Cases — untouched by mobile edits.
 */
function DesktopArchiveCases({
  labels,
  projects,
  credentials,
  onSelectTab,
}: ArchiveCasesProps) {
  const [hovered, setHovered] = useState<PortfolioTab | null>(null);
  const folders = buildFolders({ labels, projects, credentials });

  return (
    <section className="relative bg-topo-dark py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {folders.map((folder) => {
            const isOpen = hovered === folder.tab;
            return (
              <button
                key={folder.tab}
                type="button"
                onMouseEnter={() => setHovered(folder.tab)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(folder.tab)}
                onBlur={() => setHovered(null)}
                onClick={() => onSelectTab(folder.tab)}
                className="group relative text-left pt-12 focus-visible:outline-none cursor-pointer"
              >
                <div className="relative h-56 rounded-2xl bg-[#13231C] border border-[#F4F1EA]/12 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 group-hover:border-[#499F78]/50">
                  <div className="absolute -top-6 left-0 h-7 w-28 rounded-t-xl bg-[#13231C] border-t border-x border-[#F4F1EA]/12 group-hover:border-[#499F78]/50 transition-colors flex items-center px-3">
                    <span
                      className="w-2 h-2 rounded-full mr-2"
                      style={{ backgroundColor: folder.accent }}
                    />
                    <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#9FB0A6]">
                      {labels.folioTag}
                    </span>
                  </div>

                  <div className="absolute inset-x-4 top-2 h-36 pointer-events-none">
                    {folder.previews.map((src, idx) => {
                      const total = folder.previews.length;
                      const spreadAngle =
                        total === 3 ? (idx - 1) * 11 : idx === 0 ? -7 : 7;
                      const spreadX =
                        total === 3 ? (idx - 1) * 26 : idx === 0 ? -18 : 18;
                      const liftY =
                        total === 3 ? (idx === 1 ? -64 : -50) : idx === 1 ? -60 : -46;

                      return (
                        <motion.div
                          key={src}
                          animate={
                            isOpen
                              ? {
                                  y: liftY,
                                  x: spreadX,
                                  rotate: spreadAngle,
                                  scale: 1.04,
                                }
                              : {
                                  y: -14 + idx * 4,
                                  x: (idx - (total - 1) / 2) * 8,
                                  rotate: (idx - (total - 1) / 2) * 2,
                                  scale: 0.96,
                                }
                          }
                          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                          className="absolute inset-x-2 top-0 h-32 rounded-xl overflow-hidden border border-[#F4F1EA]/25 bg-[#0B1410] shadow-[0_12px_26px_rgba(0,0,0,0.45)]"
                          style={{ zIndex: idx + 1 }}
                        >
                          <img
                            src={src}
                            alt=""
                            className="w-full h-full object-cover object-top"
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-36 z-20 rounded-2xl bg-gradient-to-b from-[#172A21]/92 to-[#0E1B15]/98 backdrop-blur-md border-t border-[#F4F1EA]/16 p-5 flex flex-col justify-between transition-transform duration-300 group-hover:translate-y-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-display font-extrabold text-3xl text-[#F4F1EA] leading-none">
                          {folder.count}
                        </span>
                        <h4 className="font-bold text-base text-[#F4F1EA] mt-1">
                          {folder.label}
                        </h4>
                      </div>

                      <span className="w-9 h-9 rounded-full bg-[#0B1410]/70 border border-[#F4F1EA]/14 flex items-center justify-center text-[#9FB0A6] group-hover:text-[#F4F1EA] group-hover:border-[#D97736] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="font-mono-tech text-[11px] text-[#9FB0A6] truncate">
                      {folder.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
