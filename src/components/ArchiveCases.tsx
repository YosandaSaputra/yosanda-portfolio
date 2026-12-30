import { useState, useRef, useEffect } from 'react';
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
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleFolderClick = (tab: PortfolioTab) => {
    const isTouchLike = window.matchMedia('(hover: none)').matches;
    if (isTouchLike) {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      setTouchOpen(tab);
      navTimerRef.current = window.setTimeout(() => {
        onSelectTab(tab);
        setTouchOpen(null);
      }, 340);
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
    <section className="relative bg-topo-dark py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {folders.map((folder) => {
            const isOpen = hovered === folder.tab || touchOpen === folder.tab;
            const isPeeking = !isOpen && Boolean(inViewPeek[folder.tab]);
            return (
              <motion.button
                key={folder.tab}
                type="button"
                whileTap={{ scale: 0.98 }}
                onViewportEnter={() =>
                  setInViewPeek((prev) => ({ ...prev, [folder.tab]: true }))
                }
                viewport={{ once: true, amount: 0.55 }}
                onMouseEnter={() => setHovered(folder.tab)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(folder.tab)}
                onBlur={() => setHovered(null)}
                onClick={() => handleFolderClick(folder.tab)}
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
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
