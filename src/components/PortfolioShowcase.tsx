import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderKanban,
  Award,
  FileBadge2,
  ArrowUpRight,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MapPin,
  Layers,
  Play,
} from 'lucide-react';
import type {
  ProjectItem,
  CredentialItem,
  UILabels,
  ProjectDiscipline,
} from '../data/portfolio';
import type { PortfolioTab } from './ArchiveCases';
import { useIsMobile } from '../hooks/useIsMobile';

interface PortfolioShowcaseProps {
  labels: UILabels['portfolio'];
  projects: ProjectItem[];
  credentials: CredentialItem[];
  activeTab: PortfolioTab;
  disciplineFilter: ProjectDiscipline;
  onTabChange: (tab: PortfolioTab) => void;
  onDisciplineChange: (discipline: ProjectDiscipline) => void;
  onOpenProject: (projectId: string) => void;
}

export function PortfolioShowcase({
  labels,
  projects,
  credentials,
  activeTab,
  disciplineFilter,
  onTabChange,
  onDisciplineChange,
  onOpenProject,
}: PortfolioShowcaseProps) {
  const isMobile = useIsMobile();
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [docZoom, setDocZoom] = useState(1);
  const [docPan, setDocPan] = useState({ x: 0, y: 0 });
  const [isDraggingDoc, setIsDraggingDoc] = useState(false);
  const docDragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const activeDoc = activeDocId
    ? credentials.find((c) => c.id === activeDocId) ?? null
    : null;

  const updateZoom = (next: number) => {
    const clamped = Math.max(1, Math.min(3, Math.round(next * 100) / 100));
    setDocZoom(clamped);
    if (clamped <= 1) {
      setDocPan({ x: 0, y: 0 });
    }
  };

  useEffect(() => {
    setDocZoom(1);
    setDocPan({ x: 0, y: 0 });
    setIsDraggingDoc(false);
    docDragRef.current = null;
  }, [activeDocId]);

  const filteredProjects =
    disciplineFilter === 'all'
      ? projects
      : projects.filter((p) => p.disciplines.includes(disciplineFilter));

  const filterChips: { id: ProjectDiscipline; label: string }[] = [
    { id: 'all', label: labels.filterAll },
    { id: 'geospatial', label: labels.filterGeospatial },
    { id: 'visual', label: labels.filterVisual },
    { id: 'product', label: labels.filterProduct },
    { id: 'video', label: labels.filterVideo },
    { id: 'speaking', label: labels.filterSpeaking },
  ];

  useEffect(() => {
    if (!activeDocId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDocId(null);
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setDocZoom((z) => Math.min(3, Math.round((z + 0.5) * 100) / 100));
      }
      if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setDocZoom((z) => {
          const next = Math.max(1, Math.round((z - 0.5) * 100) / 100);
          if (next <= 1) setDocPan({ x: 0, y: 0 });
          return next;
        });
      }
      if (e.key === '0') {
        setDocZoom(1);
        setDocPan({ x: 0, y: 0 });
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeDocId]);

  const tabs: { id: PortfolioTab; label: string; icon: typeof FolderKanban }[] = [
    { id: 'projects', label: labels.tabProjects, icon: FolderKanban },
    { id: 'certificates', label: labels.tabCertificates, icon: FileBadge2 },
    { id: 'honors', label: labels.tabHonors, icon: Award },
  ];

  const certificates = credentials.filter((c) => c.type === 'certificate');
  const honors = credentials.filter((c) => c.type === 'honor');

  return (
    <section
      id="portfolio"
      className="relative scroll-mt-20 bg-topo-light text-[#13221B] pt-6 pb-16 sm:pt-14 sm:pb-28 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        <div className="flex flex-col items-center text-center space-y-4 sm:space-y-6">
          <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
            <h2 className="font-extrabold text-2xl sm:text-5xl tracking-[-0.03em] text-[#13221B]">
              {labels.heading}
            </h2>
            <p className="text-xs sm:text-base text-[#485B51]">{labels.sub}</p>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="inline-flex flex-wrap justify-center items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl bg-white/90 border border-[#13221B]/12 shadow-[0_10px_30px_rgba(19,34,27,0.08)]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-1.5 sm:gap-2 px-3 sm:px-7 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors touch-manipulation cursor-pointer ${
                    isSelected
                      ? 'text-[#F4F1EA]'
                      : 'text-[#394D43] hover:text-[#13221B]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#1E4D3B] shadow-[0_6px_18px_rgba(30,77,59,0.3)]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[420px]">
          <AnimatePresence mode={isMobile ? 'sync' : 'wait'}>
          {activeTab === 'projects' && (
            <motion.div
              key="projects-panel"
              initial={isMobile ? { opacity: 0.94, y: 6 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isMobile ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: isMobile ? 0.18 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Discipline Filter Bar */}
              <div
                role="group"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                {filterChips.map((chip) => {
                  const isActive = disciplineFilter === chip.id;
                  const count =
                    chip.id === 'all'
                      ? projects.length
                      : projects.filter((p) => p.disciplines.includes(chip.id as Exclude<ProjectDiscipline, 'all'>)).length;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => onDisciplineChange(chip.id)}
                      className={`relative inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors active:scale-95 touch-manipulation cursor-pointer ${
                        isActive
                          ? 'text-[#F4F1EA] border-transparent'
                          : 'bg-white/85 text-[#394D43] border-[#13221B]/12 hover:border-[#1E4D3B]/45 hover:text-[#13221B]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="discipline-filter-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#13221B] shadow-[0_6px_16px_rgba(19,34,27,0.2)]"
                        />
                      )}
                      <span className="relative z-10">{chip.label}</span>
                      <span
                        className={`relative z-10 text-[11px] font-mono-tech ${
                          isActive ? 'text-[#D97736]' : 'text-[#6A7D73]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-2xl sm:rounded-3xl bg-white border border-[#13221B]/12 overflow-hidden shadow-[0_14px_38px_rgba(19,34,27,0.06)] hover:shadow-[0_22px_52px_rgba(19,34,27,0.12)] hover:border-[#1E4D3B]/40 transition-[border-color,box-shadow] duration-200 flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.id)}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#101C16] text-left touch-manipulation cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97736]"
                    >
                      <img
                        src={project.cover}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1410]/70 to-transparent" />
                      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
                        <div className="flex flex-wrap gap-2">
                          {project.badge && (
                            <span className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#0B1410]/88 text-[#F4F1EA] border border-[#F4F1EA]/15">
                              {project.badge}
                            </span>
                          )}
                        </div>
                        {project.videos && project.videos.length > 0 && (
                          <span className="shrink-0 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#D97736] text-[#F4F1EA] shadow-[0_6px_16px_rgba(0,0,0,0.35)]">
                            <Play className="w-3 h-3 fill-current" />
                            <span>{project.videos.length}</span>
                          </span>
                        )}
                      </div>
                      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[#F4F1EA] font-mono-tech text-[11px]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#D97736]" />
                          {project.location}
                        </span>
                        <span>{project.year}</span>
                      </div>
                    </button>

                    <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
                      <div className="space-y-2 sm:space-y-2.5">
                        <div className="flex flex-col min-[400px]:flex-row min-[400px]:items-baseline justify-between gap-1 min-[400px]:gap-3">
                          <h3 className="font-extrabold text-lg sm:text-2xl tracking-[-0.025em] text-[#13221B]">
                            {project.title}
                          </h3>
                          <span className="font-mono-tech text-[11px] text-[#5A6E63] shrink-0">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[#1E4D3B]">{project.subtitle}</p>
                        <p className="text-[13px] sm:text-sm leading-relaxed text-[#485B51]">{project.shortDesc}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.dataAndTools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[#F5F3EC] border border-[#13221B]/10 text-[#33463C]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#13221B]/10">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E4D3B] hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] text-xs sm:text-sm font-semibold transition-all touch-manipulation cursor-pointer"
                          >
                            <span>{labels.caseStudyBtn}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>

                          <div className="flex flex-wrap items-center gap-3">
                            {project.figmaUrl && (
                              <a
                                href={project.figmaUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#13221B] hover:text-[#1E4D3B] active:scale-95 transition-all"
                              >
                                <Layers className="w-3.5 h-3.5" />
                                <span>{labels.figmaBtn}</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B55D2D] hover:text-[#8E441E] active:scale-95 transition-all"
                              >
                                <span>{labels.liveDemoBtn}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {(activeTab === 'certificates' || activeTab === 'honors') && (
            <motion.div
              key={activeTab}
              initial={isMobile ? { opacity: 0.94, y: 6 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={isMobile ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: isMobile ? 0.18 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-7"
            >
              {(activeTab === 'certificates' ? certificates : honors).map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl sm:rounded-3xl bg-white border border-[#13221B]/12 overflow-hidden shadow-[0_14px_38px_rgba(19,34,27,0.06)] hover:border-[#1E4D3B]/45 transition-[border-color,box-shadow] duration-200 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveDocId(item.id)}
                    className="relative aspect-[16/11] w-full bg-[#EAE6DA] overflow-hidden touch-manipulation cursor-zoom-in"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain p-3 pointer-events-none transition-transform duration-400 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#13221B]/88 text-[#F4F1EA] text-xs font-medium opacity-90 group-hover:opacity-100">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>{labels.inspectBtn}</span>
                    </span>
                    {item.highlight && (
                      <span className="pointer-events-none absolute top-3 left-3 font-mono-tech text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1E4D3B] text-[#F4F1EA]">
                        {item.highlight}
                      </span>
                    )}
                  </button>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-3.5 sm:gap-4">
                    <div className="space-y-1.5">
                      <h3 className="font-bold text-base sm:text-xl tracking-[-0.02em] text-[#13221B] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#1E4D3B]">{item.issuer}</p>
                      <p className="text-[13px] sm:text-sm leading-relaxed text-[#485B51] pt-1">{item.summary}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#13221B]/10 font-mono-tech text-xs text-[#5A6E63]">
                      <span>ID: {item.credentialNo}</span>
                      <span className="text-[#B55D2D] font-medium">{item.date}</span>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDocId(null)}
            className="fixed inset-0 z-[90] bg-[#0B1410]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-label={activeDoc.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#13221B]/15"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-[#F5F3EC] border-b border-[#13221B]/10">
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm sm:text-base text-[#13221B] truncate">
                    {activeDoc.title}
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#485B51] truncate">
                    {activeDoc.credentialNo} ({activeDoc.date})
                  </div>
                </div>

                {/* Zoom & Reset Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-white border border-[#13221B]/14 shadow-xs">
                    <button
                      type="button"
                      onClick={() => updateZoom(docZoom - 0.5)}
                      disabled={docZoom <= 1}
                      aria-label="Zoom out"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#13221B] hover:bg-[#F5F3EC] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-tech text-[11px] font-semibold text-[#13221B] min-w-[42px] text-center select-none">
                      {Math.round(docZoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => updateZoom(docZoom + 0.5)}
                      disabled={docZoom >= 3}
                      aria-label="Zoom in"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#13221B] hover:bg-[#F5F3EC] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                    {docZoom > 1 && (
                      <button
                        type="button"
                        onClick={() => updateZoom(1)}
                        aria-label="Reset zoom"
                        title="Reset (100%)"
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[#B55D2D] hover:bg-[#F5F3EC] transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveDocId(null)}
                    aria-label="Close preview"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#13221B]/10 hover:bg-[#13221B]/20 active:scale-95 flex items-center justify-center text-[#13221B] transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Interactive Zoom & Pan Viewport */}
              <div
                onWheel={(e) => {
                  e.preventDefault();
                  const delta = e.deltaY < 0 ? 0.25 : -0.25;
                  updateZoom(docZoom + delta);
                }}
                onPointerDown={(e) => {
                  if (docZoom <= 1) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setIsDraggingDoc(true);
                  docDragRef.current = {
                    startX: e.clientX,
                    startY: e.clientY,
                    originX: docPan.x,
                    originY: docPan.y,
                    moved: false,
                  };
                }}
                onPointerMove={(e) => {
                  if (!docDragRef.current || docZoom <= 1) return;
                  const dx = e.clientX - docDragRef.current.startX;
                  const dy = e.clientY - docDragRef.current.startY;
                  if (Math.hypot(dx, dy) > 4) docDragRef.current.moved = true;
                  const maxOffset = (docZoom - 1) * 320;
                  setDocPan({
                    x: Math.max(-maxOffset, Math.min(maxOffset, docDragRef.current.originX + dx)),
                    y: Math.max(-maxOffset, Math.min(maxOffset, docDragRef.current.originY + dy)),
                  });
                }}
                onPointerUp={() => {
                  setIsDraggingDoc(false);
                }}
                onPointerCancel={() => {
                  setIsDraggingDoc(false);
                  docDragRef.current = null;
                }}
                onClick={() => {
                  if (docDragRef.current?.moved) {
                    docDragRef.current = null;
                    return;
                  }
                  docDragRef.current = null;
                  updateZoom(docZoom > 1 ? 1 : 2);
                }}
                className={`relative p-2.5 sm:p-6 bg-[#EAE6DA] flex items-center justify-center h-[68vh] sm:h-[74vh] overflow-hidden select-none ${
                  docZoom > 1
                    ? isDraggingDoc
                      ? 'cursor-grabbing touch-none'
                      : 'cursor-grab touch-none'
                    : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={activeDoc.image}
                  alt={activeDoc.title}
                  draggable={false}
                  style={{
                    transform: `translate3d(${docPan.x}px, ${docPan.y}px, 0) scale(${docZoom})`,
                    transition: isDraggingDoc
                      ? 'none'
                      : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className="max-h-full max-w-full w-auto object-contain rounded-lg shadow-md will-change-transform pointer-events-none"
                />

                <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono-tech text-[10.5px] px-3 py-1 rounded-full bg-[#13221B]/78 text-[#F4F1EA] backdrop-blur-xs whitespace-nowrap">
                  {docZoom > 1
                    ? `${Math.round(docZoom * 100)}% · ${labels.zoomActiveHint}`
                    : labels.zoomIdleHint}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
