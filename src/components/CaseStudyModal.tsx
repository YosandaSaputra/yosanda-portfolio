import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, MapPin, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import type { ProjectItem, UILabels } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  labels: UILabels['modal'];
  onClose: () => void;
}

export function CaseStudyModal({ project, labels, onClose }: CaseStudyModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || !project || project.gallery.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setSlideIdx((i) => (i + 1) % project.gallery.length);
    } else {
      setSlideIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
    }
  };

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideIdx((i) => (i + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setSlideIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#0B1410]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl bg-[#F5F3EC] text-[#13221B] border border-[#13221B]/15 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F5F3EC]/95 backdrop-blur-md border-b border-[#13221B]/10">
              <div className="min-w-0">
                <h3
                  id="case-study-title"
                  className="font-extrabold text-xl sm:text-2xl tracking-[-0.025em] text-[#13221B] truncate"
                >
                  {project.title}
                </h3>
                <p className="font-mono-tech text-xs text-[#485B51] flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B55D2D]" />
                  <span>
                    {project.location} ({project.coords})
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="shrink-0 w-10 h-10 rounded-full bg-[#13221B]/10 hover:bg-[#13221B]/18 active:scale-95 flex items-center justify-center text-[#13221B] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              <div className="space-y-3">
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="relative rounded-2xl overflow-hidden bg-[#111E18] border border-[#13221B]/12 aspect-[16/10] flex items-center justify-center touch-pan-y select-none"
                >
                  <img
                    src={project.gallery[slideIdx].src}
                    alt={project.gallery[slideIdx].caption}
                    className="w-full h-full object-contain bg-[#0E1914]"
                  />

                  {project.gallery.length > 1 && (
                    <>
                      <span className="absolute top-2.5 right-2.5 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#0B1410]/78 text-[#F4F1EA] backdrop-blur-sm border border-[#F4F1EA]/15">
                        {slideIdx + 1} / {project.gallery.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (i) => (i - 1 + project.gallery.length) % project.gallery.length
                          )
                        }
                        aria-label="Previous image"
                        className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((i) => (i + 1) % project.gallery.length)
                        }
                        aria-label="Next image"
                        className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-xs sm:text-sm text-[#485B51]">
                    {project.gallery[slideIdx].caption}
                  </p>
                  {project.gallery.length > 1 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`View slide ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === slideIdx
                              ? 'w-6 bg-[#1E4D3B]'
                              : 'w-2 bg-[#13221B]/25 hover:bg-[#13221B]/45'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 border-y border-[#13221B]/12 py-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="min-w-0">
                    <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#5A6E63] truncate">
                      {m.label}
                    </div>
                    <div className="font-bold text-xs sm:text-base text-[#13221B] mt-0.5 leading-snug">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-[#1E4D3B]">
                    {labels.contextHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2C3F35]">{project.context}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-[#1E4D3B]">
                    {labels.roleHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2C3F35]">{project.myRole}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-[#1E4D3B]">
                    {labels.impactHeading}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#2C3F35]">
                    {project.outputAndImpact}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-bold text-sm uppercase tracking-wider text-[#1E4D3B]">
                    {labels.toolsHeading}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.dataAndTools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-white border border-[#13221B]/12 text-[#13221B]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {(project.liveUrl || project.figmaUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#13221B]/10">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E4D3B] hover:bg-[#2D6A4F] text-[#F4F1EA] text-sm font-semibold transition-colors"
                    >
                      <span>{labels.openLive}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.figmaUrl && (
                    <a
                      href={project.figmaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#13221B] hover:bg-[#22382D] text-[#F4F1EA] text-sm font-semibold transition-colors"
                    >
                      <Layers className="w-4 h-4" />
                      <span>{labels.openFigma}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EAE6DA] text-[#13221B] border border-[#13221B]/18 text-sm font-semibold transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>{labels.viewRepo}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
