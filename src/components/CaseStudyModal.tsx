import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  Film,
  Smartphone,
  Link2,
  Check,
  Youtube,
} from 'lucide-react';
import type { ProjectItem, ProjectVideoItem, UILabels } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  labels: UILabels['modal'];
  onClose: () => void;
}

const MAXRES_VIDEO_IDS = new Set([
  'RihIj01hFXU',
  'v1sG2fpD2gs',
  'xids-aNtFM0',
  'z3hxV9KbyoM',
  '1huVad96vi0',
]);

function getYoutubeThumb(id: string) {
  return MAXRES_VIDEO_IDS.has(id)
    ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
    : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function isLetterboxedThumb(id: string) {
  return !MAXRES_VIDEO_IDS.has(id);
}

export function CaseStudyModal({ project, labels, onClose }: CaseStudyModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoFilter, setVideoFilter] = useState<'all' | 'landscape' | 'short'>('all');
  const [linkCopied, setLinkCopied] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const videos = project?.videos ?? [];
  const hasVideos = videos.length > 0;

  const landscapeVideos = videos.filter((v) => v.format === 'landscape');
  const shortVideos = videos.filter((v) => v.format === 'short');

  const visibleVideos =
    videoFilter === 'all'
      ? videos
      : videoFilter === 'landscape'
        ? landscapeVideos
        : shortVideos;

  const activeVideo: ProjectVideoItem | null =
    videos.find((v) => v.id === activeVideoId) ?? videos[0] ?? null;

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
    setActiveVideoId(project?.videos?.[0]?.id ?? null);
    setIsPlayingVideo(false);
    setVideoFilter('all');
    setLinkCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!hasVideos && project.gallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlideIdx((i) => (i + 1) % project.gallery.length);
        }
        if (e.key === 'ArrowLeft') {
          setSlideIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, hasVideos]);

  const handleCopyDirectLink = async () => {
    if (!project) return;
    const url = `${window.location.origin}${window.location.pathname}#work/${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      window.location.hash = `work/${project.id}`;
    }
  };

  const handleSelectVideo = (video: ProjectVideoItem, autoPlay = false) => {
    setActiveVideoId(video.id);
    setIsPlayingVideo(autoPlay);
  };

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
            className="relative w-full max-w-4xl max-h-[90vh] max-h-[90dvh] overflow-y-auto overscroll-contain rounded-3xl bg-[#F5F3EC] text-[#13221B] border border-[#13221B]/15 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-[#F5F3EC]/95 backdrop-blur-md border-b border-[#13221B]/10">
              <div className="min-w-0">
                <h3
                  id="case-study-title"
                  className="font-extrabold text-lg sm:text-2xl tracking-[-0.025em] text-[#13221B] truncate"
                >
                  {project.title}
                </h3>
                <p className="font-mono-tech text-[11px] sm:text-xs text-[#485B51] flex items-center gap-1.5 mt-0.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#B55D2D] shrink-0" />
                  <span className="truncate">
                    {project.location} ({project.coords})
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyDirectLink}
                  title={labels.copyLink}
                  className="inline-flex items-center gap-1.5 h-9 sm:h-10 px-3 sm:px-3.5 rounded-full bg-white hover:bg-[#EAE6DA] border border-[#13221B]/14 text-xs font-semibold text-[#13221B] active:scale-95 transition-all cursor-pointer"
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1E4D3B]" />
                      <span className="hidden sm:inline text-[#1E4D3B]">{labels.linkCopied}</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5 text-[#485B51]" />
                      <span className="hidden sm:inline">{labels.copyLink}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#13221B]/10 hover:bg-[#13221B]/18 active:scale-95 flex items-center justify-center text-[#13221B] transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
              {/* Interactive Screening Room for Video Projects */}
              {hasVideos && activeVideo ? (
                <div className="space-y-4">
                  {/* Main Screening Stage */}
                  <div className="rounded-2xl overflow-hidden bg-[#0B1410] border border-[#13221B]/15 shadow-[0_18px_44px_rgba(11,20,16,0.22)]">
                    <div className="relative w-full bg-[#09100D] flex items-center justify-center">
                      {activeVideo.format === 'short' ? (
                        <div className="w-full py-4 sm:py-5 px-4 flex justify-center bg-[radial-gradient(circle_at_center,rgba(45,106,79,0.22),#09100D_72%)]">
                          <div className="relative w-[220px] sm:w-[270px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#F4F1EA]/18 bg-black shadow-[0_18px_46px_rgba(0,0,0,0.65)]">
                            {isPlayingVideo ? (
                              <iframe
                                key={activeVideo.id}
                                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                                title={activeVideo.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full border-0"
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => setIsPlayingVideo(true)}
                                className="group relative w-full h-full cursor-pointer text-left"
                              >
                                <img
                                  src={getYoutubeThumb(activeVideo.id)}
                                  alt={activeVideo.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/85 via-[#0B1410]/20 to-transparent" />
                                <span className="absolute inset-0 flex items-center justify-center">
                                  <span className="w-14 h-14 rounded-full bg-[#D97736] group-hover:bg-[#E68542] text-[#F4F1EA] flex items-center justify-center shadow-[0_10px_28px_rgba(217,119,54,0.5)] transition-transform duration-200 group-hover:scale-110">
                                    <Play className="w-6 h-6 fill-current ml-0.5" />
                                  </span>
                                </span>
                                <span className="absolute top-3 left-3 font-mono-tech text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B1410]/82 text-[#F4F1EA] border border-[#F4F1EA]/15">
                                  9:16 Short
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="relative w-full aspect-video bg-black">
                          {isPlayingVideo ? (
                            <iframe
                              key={activeVideo.id}
                              src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                              title={activeVideo.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="w-full h-full border-0"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() => setIsPlayingVideo(true)}
                              className="group relative w-full h-full cursor-pointer text-left overflow-hidden"
                            >
                              <img
                                src={getYoutubeThumb(activeVideo.id)}
                                alt={activeVideo.title}
                                className={`w-full h-full object-cover transition-transform duration-500 ${
                                  isLetterboxedThumb(activeVideo.id)
                                    ? 'scale-[1.35] group-hover:scale-[1.39]'
                                    : 'group-hover:scale-[1.03]'
                                }`}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/85 via-[#0B1410]/25 to-[#0B1410]/20" />
                              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                                <span className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#D97736] group-hover:bg-[#E68542] text-[#F4F1EA] flex items-center justify-center shadow-[0_14px_34px_rgba(217,119,54,0.5)] transition-transform duration-200 group-hover:scale-110">
                                  <Play className="w-7 h-7 fill-current ml-1" />
                                </span>
                                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#0B1410]/80 text-[#F4F1EA] border border-[#F4F1EA]/20">
                                  {labels.playVideo}
                                </span>
                              </span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Active Video Info Strip */}
                    <div className="px-4 sm:px-5 py-3.5 bg-[#111E18] border-t border-[#F4F1EA]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-[#F4F1EA]">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] text-[#9FB0A6]">
                          <span className="px-2 py-0.5 rounded bg-[#1E4D3B] text-[#F4F1EA] font-semibold">
                            {activeVideo.category}
                          </span>
                          <span>{activeVideo.year}</span>
                          <span>·</span>
                          <span className="text-[#D97736]">{activeVideo.role}</span>
                        </div>
                        <p className="font-bold text-sm sm:text-base text-[#F4F1EA] mt-1 leading-snug">
                          {activeVideo.title}
                        </p>
                      </div>
                      <a
                        href={
                          activeVideo.format === 'short'
                            ? `https://youtube.com/shorts/${activeVideo.id}`
                            : `https://youtu.be/${activeVideo.id}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B1410] hover:bg-[#1E4D3B] border border-[#F4F1EA]/15 text-xs font-semibold text-[#F4F1EA] transition-colors"
                      >
                        <Youtube className="w-3.5 h-3.5 text-[#D97736]" />
                        <span>{labels.watchOnYoutube}</span>
                      </a>
                    </div>
                  </div>

                  {/* Playlist Filter & Grid */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Film className="w-4 h-4 text-[#1E4D3B]" />
                        <span className="font-bold text-xs sm:text-sm uppercase tracking-wider text-[#1E4D3B]">
                          {labels.videoCatalogHeading} ({videos.length})
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#13221B]/12">
                        {[
                          { id: 'all' as const, label: `${labels.videoAll} (${videos.length})` },
                          {
                            id: 'landscape' as const,
                            label: `${labels.videoLandscape} (${landscapeVideos.length})`,
                          },
                          {
                            id: 'short' as const,
                            label: `${labels.videoShorts} (${shortVideos.length})`,
                          },
                        ].map((tab) => {
                          const isSelected = videoFilter === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setVideoFilter(tab.id)}
                              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#13221B] text-[#F4F1EA]'
                                  : 'text-[#485B51] hover:text-[#13221B]'
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {visibleVideos.map((vid) => {
                        const isSelected = vid.id === activeVideo.id;
                        return (
                          <button
                            key={vid.id}
                            type="button"
                            onClick={() => handleSelectVideo(vid, true)}
                            className={`group flex items-center gap-3 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#111E18] text-[#F4F1EA] border-[#1E4D3B] shadow-[0_8px_22px_rgba(19,34,27,0.16)]'
                                : 'bg-white hover:bg-[#FAF8F3] text-[#13221B] border-[#13221B]/12 hover:border-[#1E4D3B]/45'
                            }`}
                          >
                            <div className="relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden bg-[#0B1410] shrink-0">
                              <img
                                src={getYoutubeThumb(vid.id)}
                                alt={vid.title}
                                loading="lazy"
                                decoding="async"
                                className={`w-full h-full object-cover transition-transform duration-300 ${
                                  isLetterboxedThumb(vid.id)
                                    ? 'scale-[1.35] group-hover:scale-[1.4]'
                                    : 'group-hover:scale-105'
                                }`}
                              />
                              <span className="absolute inset-0 bg-[#0B1410]/30 flex items-center justify-center">
                                <span
                                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 ${
                                    isSelected
                                      ? 'bg-[#D97736] text-[#F4F1EA]'
                                      : 'bg-[#0B1410]/80 text-[#F4F1EA]'
                                  }`}
                                >
                                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                                </span>
                              </span>
                              {vid.format === 'short' && (
                                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-[#0B1410]/85 text-[#F4F1EA] font-mono-tech text-[9px] inline-flex items-center gap-0.5">
                                  <Smartphone className="w-2.5 h-2.5 text-[#D97736]" />
                                  9:16
                                </span>
                              )}
                            </div>

                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-1.5 font-mono-tech text-[10px]">
                                <span
                                  className={`px-1.5 py-0.5 rounded font-semibold ${
                                    isSelected
                                      ? 'bg-[#1E4D3B] text-[#F4F1EA]'
                                      : 'bg-[#F5F3EC] text-[#1E4D3B]'
                                  }`}
                                >
                                  {vid.category}
                                </span>
                                <span className={isSelected ? 'text-[#9FB0A6]' : 'text-[#5A6E63]'}>
                                  {vid.year}
                                </span>
                              </div>
                              <p
                                className={`text-xs font-bold leading-snug line-clamp-2 ${
                                  isSelected ? 'text-[#F4F1EA]' : 'text-[#13221B]'
                                }`}
                              >
                                {vid.title}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                /* Standard Photo Gallery Slider */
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
              )}

              {/* Metrics Strip */}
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

              {/* Case Study Narrative */}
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
