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
  isOpen,
  onTapFolder,
  onOpenDirect,
}: {
  folder: ArchiveFolderDef;
  folioTag: string;
  isOpen: boolean;
  onTapFolder: () => void;
  onOpenDirect: () => void;
}) {
  const { ref, inView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.2,
    rootMargin: '0px',
  });

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onTapFolder}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDirect();
        }
      }}
      className={`block w-full text-left pt-12 focus-visible:outline-none touch-manipulation cursor-pointer select-none transform-gpu transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      <div
        className={`relative h-44 rounded-2xl bg-[#13231C] border shadow-[0_16px_38px_rgba(0,0,0,0.42)] transition-colors duration-300 ${
          isOpen ? 'border-[#499F78]/75' : 'border-[#F4F1EA]/12'
        }`}
      >
        {/* Folder Tab */}
        <div
          className={`absolute -top-5 left-0 h-6 w-24 rounded-t-xl bg-[#13231C] border-t border-x flex items-center px-2.5 transition-colors duration-300 ${
            isOpen ? 'border-[#499F78]/75' : 'border-[#F4F1EA]/12'
          }`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full mr-1.5"
            style={{ backgroundColor: folder.accent }}
          />
          <span className="font-mono-tech text-[9.5px] font-semibold uppercase tracking-wider text-[#9FB0A6]">
            {folioTag}
          </span>
        </div>

        {/* GPU Preview Cards: peek on scroll-in, then LIFT HIGH & FAN WIDE when tapped! */}
        <div className="pointer-events-none absolute inset-x-4 top-2 h-28">
          {folder.previews.map((src, idx) => {
            const total = folder.previews.length;
            const peekX = total === 3 ? (idx - 1) * 14 : idx === 0 ? -10 : 10;
            const peekRot = total === 3 ? (idx - 1) * 4 : idx === 0 ? -3 : 3;
            const peekY = total === 3 ? (idx === 1 ? -18 : -11) : idx === 1 ? -16 : -10;

            const openX = total === 3 ? (idx - 1) * 26 : idx === 0 ? -20 : 20;
            const openRot = total === 3 ? (idx - 1) * 11 : idx === 0 ? -8 : 8;
            const openY = total === 3 ? (idx === 1 ? -58 : -44) : idx === 1 ? -54 : -42;

            const transform = isOpen
              ? `translate3d(${openX}px, ${openY}px, 0) rotate(${openRot}deg) scale(1.06)`
              : inView
                ? `translate3d(${peekX}px, ${peekY}px, 0) rotate(${peekRot}deg) scale(0.98)`
                : 'translate3d(0px, 12px, 0) rotate(0deg) scale(0.9)';

            return (
              <div
                key={src}
                className="absolute inset-x-4 top-0 h-26 rounded-xl overflow-hidden border border-[#F4F1EA]/26 bg-[#0B1410] shadow-[0_12px_26px_rgba(0,0,0,0.46)] transform-gpu will-change-transform transition-transform duration-[520ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]"
                style={{
                  zIndex: idx + 1,
                  transitionDelay: isOpen ? `${idx * 35}ms` : `${90 + idx * 55}ms`,
                  transform,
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

        {/* Front Pocket (drops slightly on open for physical folder depth) */}
        <div
          className={`absolute inset-x-0 bottom-0 h-[112px] z-20 rounded-2xl bg-gradient-to-b from-[#172A21]/96 to-[#0E1B15]/99 border-t border-[#F4F1EA]/16 px-4 py-3.5 flex flex-col justify-between transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? 'translate-y-1' : 'translate-y-0'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="pointer-events-none">
              <span className="font-display font-extrabold text-2xl text-[#F4F1EA] leading-none">
                {folder.count}
              </span>
              <h4 className="font-bold text-sm text-[#F4F1EA] mt-0.5">
                {folder.label}
              </h4>
            </div>

            <button
              type="button"
              aria-label={`Open ${folder.label}`}
              onClick={(e) => {
                e.stopPropagation();
                onOpenDirect();
              }}
              className={`shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 active:scale-90 touch-manipulation cursor-pointer ${
                isOpen
                  ? 'bg-[#D97736] border-[#D97736] text-[#F4F1EA] scale-105 shadow-[0_0_18px_rgba(217,119,54,0.45)]'
                  : 'bg-[#0B1410]/75 border-[#F4F1EA]/16 text-[#D97736]'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <p className="pointer-events-none font-mono-tech text-[10.5px] text-[#9FB0A6] truncate">
            {folder.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Mobile-native archive folio stack (<640px — identical on iOS & Android):
 * - Scroll in: preview cards peek cleanly
 * - Tap 1: cards lift high & fan wide with elastic GPU cubic-bezier spring + orange CTA glow
 * - Tap 2 (or tap arrow button directly): jumps straight into that Portfolio tab.
 */
function MobileArchiveCases({
  labels,
  projects,
  credentials,
  onSelectTab,
}: ArchiveCasesProps) {
  const [openTab, setOpenTab] = useState<PortfolioTab | null>(null);
  const folders = buildFolders({ labels, projects, credentials });

  const handleTapFolder = (tab: PortfolioTab) => {
    if (openTab !== tab) {
      setOpenTab(tab);
      return;
    }
    setOpenTab(null);
    onSelectTab(tab);
  };

  return (
    <section className="relative bg-topo-dark py-12 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {folders.map((folder) => (
          <MobileArchiveFolderCard
            key={folder.tab}
            folder={folder}
            folioTag={labels.folioTag}
            isOpen={openTab === folder.tab}
            onTapFolder={() => handleTapFolder(folder.tab)}
            onOpenDirect={() => {
              setOpenTab(null);
              onSelectTab(folder.tab);
            }}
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
