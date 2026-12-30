import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem, CredentialItem, UILabels } from '../data/portfolio';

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

export function ArchiveCases({
  labels,
  projects,
  credentials,
  onSelectTab,
}: ArchiveCasesProps) {
  const [hovered, setHovered] = useState<PortfolioTab | null>(null);
  const [touchOpen, setTouchOpen] = useState<PortfolioTab | null>(null);
  const [inViewPeek, setInViewPeek] = useState<Partial<Record<PortfolioTab, boolean>>>({});
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(
      window.matchMedia('(hover: none)').matches ||
        window.matchMedia('(pointer: coarse)').matches
    );
  }, []);

  const handleFolderClick = (tab: PortfolioTab) => {
    if (isTouchDevice) {
      // Tap 1: buka & mekarkan kartu 3D penuh; Tap 2: buka tab di Portfolio
      if (touchOpen !== tab) {
        setTouchOpen(tab);
        return;
      }
      setTouchOpen(null);
      onSelectTab(tab);
      return;
    }
    onSelectTab(tab);
  };

  const certificates = credentials.filter((c) => c.type === 'certificate');
  const honors = credentials.filter((c) => c.type === 'honor');

  const folders: ArchiveFolderDef[] = [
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

  return (
    <section className="relative bg-topo-dark py-16 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {folders.map((folder) => {
            const isOpen = hovered === folder.tab || touchOpen === folder.tab;
            const isPeeking = isTouchDevice && !isOpen && Boolean(inViewPeek[folder.tab]);
            return (
              <motion.div
                key={folder.tab}
                role="button"
                tabIndex={0}
                onViewportEnter={() => {
                  if (isTouchDevice) {
                    setInViewPeek((prev) => ({ ...prev, [folder.tab]: true }));
                  }
                }}
                viewport={{ once: true, amount: 0.25 }}
                onMouseEnter={() => {
                  if (!isTouchDevice) setHovered(folder.tab);
                }}
                onMouseLeave={() => {
                  if (!isTouchDevice) setHovered(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTab(folder.tab);
                  }
                }}
                onClick={() => handleFolderClick(folder.tab)}
                className="group relative text-left pt-14 sm:pt-12 focus-visible:outline-none touch-manipulation cursor-pointer select-none"
              >
                <div
                  className={`relative h-56 rounded-2xl bg-[#13231C] border shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#499F78]/65'
                      : 'border-[#F4F1EA]/12 group-hover:border-[#499F78]/50'
                  }`}
                >
                  <div
                    className={`absolute -top-6 left-0 h-7 w-28 rounded-t-xl bg-[#13231C] border-t border-x transition-colors flex items-center px-3 ${
                      isOpen
                        ? 'border-[#499F78]/65'
                        : 'border-[#F4F1EA]/12 group-hover:border-[#499F78]/50'
                    }`}
                  >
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
                        total === 3 ? (idx - 1) * 12 : idx === 0 ? -8 : 8;
                      const spreadX =
                        total === 3 ? (idx - 1) * 28 : idx === 0 ? -20 : 20;
                      const liftY =
                        total === 3 ? (idx === 1 ? -68 : -54) : idx === 1 ? -62 : -48;

                      return (
                        <motion.div
                          key={src}
                          animate={
                            isOpen
                              ? {
                                  y: liftY,
                                  x: spreadX,
                                  rotate: spreadAngle,
                                  scale: 1.05,
                                }
                              : isPeeking
                                ? {
                                    y: -26 + idx * 5,
                                    x: (idx - (total - 1) / 2) * 14,
                                    rotate: (idx - (total - 1) / 2) * 5,
                                    scale: 0.99,
                                  }
                                : {
                                    y: -14 + idx * 4,
                                    x: (idx - (total - 1) / 2) * 8,
                                    rotate: (idx - (total - 1) / 2) * 2,
                                    scale: 0.96,
                                  }
                          }
                          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                          className="absolute inset-x-2 top-0 h-32 rounded-xl overflow-hidden border border-[#F4F1EA]/25 bg-[#0B1410] shadow-[0_12px_26px_rgba(0,0,0,0.45)] transform-gpu will-change-transform"
                          style={{ zIndex: idx + 1 }}
                        >
                          <img
                            src={src}
                            alt=""
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  <motion.div
                    animate={isOpen ? { y: 4 } : { y: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="absolute inset-x-0 bottom-0 h-36 z-20 rounded-2xl bg-gradient-to-b from-[#172A21]/96 to-[#0E1B15]/99 sm:backdrop-blur-md border-t border-[#F4F1EA]/16 p-5 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-display font-extrabold text-3xl text-[#F4F1EA] leading-none">
                          {folder.count}
                        </span>
                        <h4 className="font-bold text-base text-[#F4F1EA] mt-1">
                          {folder.label}
                        </h4>
                      </div>

                      <button
                        type="button"
                        aria-label={`Open ${folder.label}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setTouchOpen(null);
                          onSelectTab(folder.tab);
                        }}
                        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all touch-manipulation cursor-pointer active:scale-90 ${
                          isOpen
                            ? 'bg-[#D97736] border-[#D97736] text-[#F4F1EA] scale-105 shadow-[0_0_18px_rgba(217,119,54,0.45)]'
                            : 'bg-[#0B1410]/70 border-[#F4F1EA]/14 text-[#9FB0A6] group-hover:text-[#F4F1EA] group-hover:border-[#D97736]'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="font-mono-tech text-[11px] text-[#9FB0A6] truncate">
                      {folder.subtitle}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
