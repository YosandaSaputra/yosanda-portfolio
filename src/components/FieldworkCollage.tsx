import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mountain,
  Clapperboard,
  Mic,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  LayoutGrid,
  Shuffle,
  RotateCcw,
  GripHorizontal,
  Calendar,
  MapPin,
} from 'lucide-react';
import type { FieldPhoto, MomentCategory, UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

interface FieldworkCollageProps {
  labels: UILabels['collage'];
  photos: FieldPhoto[];
  onOpenProject?: (projectId: string) => void;
}

const CATEGORY_META: Record<
  Exclude<MomentCategory, 'all'>,
  { icon: typeof Mountain; dot: string }
> = {
  field: { icon: Mountain, dot: '#2D6A4F' },
  production: { icon: Clapperboard, dot: '#D97736' },
  stage: { icon: Mic, dot: '#B5892F' },
};

export function FieldworkCollage({
  labels,
  photos,
  onOpenProject,
}: FieldworkCollageProps) {
  const isMobile = useIsMobile();
  const [activeCategory, setActiveCategory] = useState<MomentCategory>('all');
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const filteredPhotos =
    activeCategory === 'all'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const selectedIndex = selectedPhotoId
    ? filteredPhotos.findIndex((p) => p.id === selectedPhotoId)
    : -1;
  const selectedPhoto =
    selectedIndex >= 0 ? filteredPhotos[selectedIndex] : null;

  const goPrev = useCallback(() => {
    if (filteredPhotos.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setSelectedPhotoId(filteredPhotos[prevIdx].id);
  }, [filteredPhotos, selectedIndex]);

  const goNext = useCallback(() => {
    if (filteredPhotos.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredPhotos.length;
    setSelectedPhotoId(filteredPhotos[nextIdx].id);
  }, [filteredPhotos, selectedIndex]);

  useEffect(() => {
    if (!selectedPhotoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhotoId(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedPhotoId, goPrev, goNext]);

  const filterChips: { id: MomentCategory; label: string }[] = [
    { id: 'all', label: labels.filterAll },
    { id: 'field', label: labels.filterField },
    { id: 'production', label: labels.filterProduction },
    { id: 'stage', label: labels.filterStage },
  ];

  const handleOpenRelated = (projectId: string) => {
    setSelectedPhotoId(null);
    onOpenProject?.(projectId);
  };

  return (
    <>
      {isMobile ? (
        <MobileMomentBoard
          labels={labels}
          allPhotos={photos}
          filteredPhotos={filteredPhotos}
          filterChips={filterChips}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectPhoto={setSelectedPhotoId}
        />
      ) : (
        <DesktopArchiveDesk
          labels={labels}
          allPhotos={photos}
          filteredPhotos={filteredPhotos}
          filterChips={filterChips}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectPhoto={setSelectedPhotoId}
        />
      )}

      <StoryLightbox
        photo={selectedPhoto}
        index={selectedIndex}
        total={filteredPhotos.length}
        viewRelatedLabel={labels.viewRelatedProject}
        onClose={() => setSelectedPhotoId(null)}
        onPrev={goPrev}
        onNext={goNext}
        onOpenProject={onOpenProject ? handleOpenRelated : undefined}
      />
    </>
  );
}

interface BoardSharedProps {
  labels: UILabels['collage'];
  allPhotos: FieldPhoto[];
  filteredPhotos: FieldPhoto[];
  filterChips: { id: MomentCategory; label: string }[];
  activeCategory: MomentCategory;
  onCategoryChange: (cat: MomentCategory) => void;
  onSelectPhoto: (id: string) => void;
}

/**
 * Desktop Tactile Archive Desk (Option A + B):
 * - Category filter bar (All / Field / Video & Camera / Stage & Team)
 * - Draggable polaroid plates with z-index lift, archival tape, & frame index
 * - Pinboard vs Tidy Grid mode + Reset Desk button
 * - Generous spacing so tilted cards NEVER cover another card's caption
 */
function DesktopArchiveDesk({
  labels,
  allPhotos,
  filteredPhotos,
  filterChips,
  activeCategory,
  onCategoryChange,
  onSelectPhoto,
}: BoardSharedProps) {
  const deskRef = useRef<HTMLDivElement>(null);
  const [deskMode, setDeskMode] = useState<'pinboard' | 'tidy'>('pinboard');
  const [resetEpoch, setResetEpoch] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const topZRef = useRef(10);

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZMap((prev) => ({ ...prev, [id]: nextZ }));
  };

  const handleResetDesk = () => {
    setResetEpoch((n) => n + 1);
    setHasDragged(false);
    setZMap({});
    topZRef.current = 10;
  };

  const handleToggleMode = (mode: 'pinboard' | 'tidy') => {
    setDeskMode(mode);
    setResetEpoch((n) => n + 1);
    setHasDragged(false);
  };

  return (
    <section className="relative bg-topo-light text-[#13221B] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#13221B]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        {/* Heading + Mode Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#13221B]">
              {labels.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#485B51]">{labels.sub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center p-1 rounded-full bg-white/90 border border-[#13221B]/12 shadow-[0_6px_18px_rgba(19,34,27,0.06)]">
              <button
                type="button"
                onClick={() => handleToggleMode('pinboard')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  deskMode === 'pinboard'
                    ? 'bg-[#13221B] text-[#F4F1EA]'
                    : 'text-[#485B51] hover:text-[#13221B]'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{labels.scatterBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => handleToggleMode('tidy')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  deskMode === 'tidy'
                    ? 'bg-[#13221B] text-[#F4F1EA]'
                    : 'text-[#485B51] hover:text-[#13221B]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{labels.tidyBtn}</span>
              </button>
            </div>

            {hasDragged && (
              <motion.button
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                type="button"
                onClick={handleResetDesk}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E4D3B] hover:bg-[#2D6A4F] text-[#F4F1EA] text-xs font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{labels.resetDeskBtn}</span>
              </motion.button>
            )}
          </div>
        </div>

        {/* Filter Pills + Hint */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#13221B]/10">
          <div
            role="group"
            aria-label="Filter moments by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterChips.map((chip) => {
              const isActive = activeCategory === chip.id;
              const count =
                chip.id === 'all'
                  ? allPhotos.length
                  : allPhotos.filter((p) => p.category === chip.id).length;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => {
                    onCategoryChange(chip.id);
                    setHasDragged(false);
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#F4F1EA] border-transparent'
                      : 'bg-white/85 text-[#394D43] border-[#13221B]/12 hover:border-[#1E4D3B]/45 hover:text-[#13221B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="moment-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1E4D3B] shadow-[0_6px_16px_rgba(30,77,59,0.25)]"
                    />
                  )}
                  <span className="relative z-10">{chip.label}</span>
                  <span
                    className={`relative z-10 font-mono-tech text-[11px] ${
                      isActive ? 'text-[#F4F1EA]/85' : 'text-[#6A7D73]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#5A6E63]">
            <GripHorizontal className="w-3.5 h-3.5 text-[#B55D2D]" />
            <span>{labels.hint}</span>
          </span>
        </div>

        {/* Interactive Draggable Pinboard Grid (Generous vertical spacing prevents any overlap) */}
        <div
          ref={deskRef}
          className="relative grid grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 sm:gap-x-8 sm:gap-y-14 pt-4 pb-6"
        >
          {filteredPhotos.map((photo, idx) => (
            <DraggableArchivePlate
              key={`${photo.id}-${resetEpoch}`}
              photo={photo}
              index={idx}
              deskMode={deskMode}
              constraintsRef={deskRef}
              zIndex={zMap[photo.id] ?? 1}
              onBringToFront={() => bringToFront(photo.id)}
              onMarkDragged={() => setHasDragged(true)}
              onOpen={() => onSelectPhoto(photo.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface DraggableArchivePlateProps {
  photo: FieldPhoto;
  index: number;
  deskMode: 'pinboard' | 'tidy';
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  zIndex: number;
  onBringToFront: () => void;
  onMarkDragged: () => void;
  onOpen: () => void;
}

function DraggableArchivePlate({
  photo,
  index,
  deskMode,
  constraintsRef,
  zIndex,
  onBringToFront,
  onMarkDragged,
  onOpen,
}: DraggableArchivePlateProps) {
  const dragDistRef = useRef(0);
  const meta = CATEGORY_META[photo.category];
  const Icon = meta.icon;
  const targetRotate = deskMode === 'tidy' ? 0 : photo.rotate;
  const targetOffsetY = deskMode === 'tidy' ? 0 : photo.offsetY;

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.12}
      dragMomentum={false}
      initial={{ opacity: 0, y: 24, rotate: targetRotate * 1.4, scale: 0.95 }}
      whileInView={{
        opacity: 1,
        y: targetOffsetY,
        rotate: targetRotate,
        scale: 1,
      }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{
        rotate: 0,
        scale: 1.025,
        y: targetOffsetY - 6,
      }}
      whileDrag={{
        scale: 1.05,
        rotate: 0,
        cursor: 'grabbing',
      }}
      transition={{
        type: 'spring',
        stiffness: 290,
        damping: 24,
        delay: Math.min(index, 5) * 0.04,
      }}
      onDragStart={() => {
        dragDistRef.current = 0;
        onBringToFront();
      }}
      onDrag={(_, info) => {
        const dist = Math.hypot(info.offset.x, info.offset.y);
        if (dist > dragDistRef.current) dragDistRef.current = dist;
        if (dist > 8) onMarkDragged();
      }}
      onClick={() => {
        if (dragDistRef.current > 6) {
          dragDistRef.current = 0;
          return;
        }
        onOpen();
      }}
      style={{ zIndex }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative select-none text-left bg-white p-3 rounded-2xl border border-[#13221B]/12 shadow-[0_14px_34px_rgba(19,34,27,0.09)] hover:shadow-[0_24px_48px_rgba(19,34,27,0.16)] hover:border-[#1E4D3B]/35 cursor-grab active:cursor-grabbing will-change-transform"
    >
      {/* Subtle Archival Masking Tape Strip */}
      {deskMode === 'pinboard' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-[3px] bg-[#E8E1CC]/85 border border-[#13221B]/10 shadow-xs"
        />
      )}

      {/* Photo Frame */}
      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#111E18]">
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-center pointer-events-none transition-transform duration-500 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#0B1410]/78 text-[#F4F1EA] backdrop-blur-xs border border-[#F4F1EA]/15">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: meta.dot }}
          />
          <span>#{String(index + 1).padStart(2, '0')}</span>
        </span>
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0B1410]/75 text-[#F4F1EA] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Caption & Meta */}
      <div className="pt-3 pb-1 px-1 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="font-bold text-sm text-[#13221B] truncate">
              {photo.caption}
            </div>
            <div className="text-[11px] text-[#485B51] truncate">
              {photo.location}
            </div>
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#B55D2D] font-semibold mt-0.5">
            <Icon className="w-3 h-3" />
            <span>{photo.elevation}</span>
          </span>
        </div>
        <p className="text-xs text-[#5A6E63] line-clamp-2 leading-relaxed">
          {photo.story}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Dedicated Mobile Moment Board (<640px — locked 60/120fps on iOS & Android):
 * - Category filter pills
 * - Safe 2-column archival polaroid grid with zero overlap and zero drag-scroll conflict
 * - Tap opens full Story Lightbox with touch swipe + related project jump
 */
function MobileMomentBoard({
  labels,
  allPhotos,
  filteredPhotos,
  filterChips,
  activeCategory,
  onCategoryChange,
  onSelectPhoto,
}: BoardSharedProps) {
  const { ref: gridRef, inView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px',
  });

  return (
    <section className="relative bg-topo-light text-[#13221B] py-12 px-4 border-t border-[#13221B]/10 overflow-x-clip">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-extrabold text-2xl tracking-[-0.03em] text-[#13221B]">
            {labels.heading}
          </h2>
          <p className="text-xs leading-relaxed text-[#485B51]">{labels.sub}</p>
          <p className="font-mono-tech text-[10.5px] text-[#5A6E63] pt-0.5">
            {labels.mobileHint}
          </p>
        </div>

        {/* Mobile Filter Chips */}
        <div
          role="group"
          aria-label="Filter moments by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {filterChips.map((chip) => {
            const isActive = activeCategory === chip.id;
            const count =
              chip.id === 'all'
                ? allPhotos.length
                : allPhotos.filter((p) => p.category === chip.id).length;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onCategoryChange(chip.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors active:scale-95 touch-manipulation cursor-pointer ${
                  isActive
                    ? 'bg-[#1E4D3B] text-[#F4F1EA] border-[#1E4D3B]'
                    : 'bg-white/90 text-[#394D43] border-[#13221B]/12'
                }`}
              >
                <span>{chip.label}</span>
                <span
                  className={`font-mono-tech text-[10px] ${
                    isActive ? 'text-[#F4F1EA]/85' : 'text-[#6A7D73]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Safe 2-Column Archival Grid */}
        <div ref={gridRef} className="grid grid-cols-2 gap-x-3 gap-y-5 pt-2">
          {filteredPhotos.map((photo, idx) => {
            const meta = CATEGORY_META[photo.category];
            const subtleRot = Number((photo.rotate * 0.45).toFixed(2));
            return (
              <div
                key={photo.id}
                className="transform-gpu will-change-transform transition-[transform,opacity] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transitionDelay: `${Math.min(idx, 5) * 55}ms`,
                  opacity: inView ? 1 : 0,
                  transform: inView
                    ? `translate3d(0px, 0px, 0) rotate(${subtleRot}deg)`
                    : 'translate3d(0px, 20px, 0) rotate(0deg)',
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo.id)}
                  className="relative block w-full text-left bg-white p-1.5 rounded-2xl border border-[#13221B]/12 shadow-[0_10px_24px_rgba(19,34,27,0.09)] active:scale-[0.98] transition-transform duration-150 touch-manipulation cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-9 h-3 rounded-[2px] bg-[#E8E1CC]/90 border border-[#13221B]/10"
                  />
                  <div className="pointer-events-none relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#111E18]">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                    <span
                      className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full ring-2 ring-[#0B1410]/70"
                      style={{ backgroundColor: meta.dot }}
                    />
                  </div>
                  <div className="pointer-events-none pt-2 pb-1 px-1 space-y-0.5">
                    <div className="font-bold text-[11.5px] text-[#13221B] truncate">
                      {photo.caption}
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] text-[#485B51] truncate">
                        {photo.location}
                      </span>
                      <span className="shrink-0 font-mono-tech text-[9.5px] text-[#B55D2D] font-medium">
                        {photo.elevation}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface StoryLightboxProps {
  photo: FieldPhoto | null;
  index: number;
  total: number;
  viewRelatedLabel: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenProject?: (projectId: string) => void;
}

function StoryLightbox({
  photo,
  index,
  total,
  viewRelatedLabel,
  onClose,
  onPrev,
  onNext,
  onOpenProject,
}: StoryLightboxProps) {
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) onNext();
    else onPrev();
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#0B1410]/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[90vh] max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#F5F3EC] rounded-3xl shadow-2xl border border-[#F4F1EA]/20"
          >
            {/* Image Stage with Prev/Next & Touch Swipe */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative bg-[#0B1410] flex items-center justify-center select-none touch-pan-y"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full max-h-[58vh] object-contain"
              />

              <span className="absolute top-3 left-3 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#0B1410]/80 text-[#F4F1EA] border border-[#F4F1EA]/15">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0B1410]/82 text-[#F4F1EA] flex items-center justify-center hover:bg-[#2D6A4F] active:scale-95 transition-all touch-manipulation cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous moment"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] flex items-center justify-center transition-all touch-manipulation cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next moment"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B1410]/80 hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] flex items-center justify-center transition-all touch-manipulation cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Editorial Story Panel */}
            <div className="p-4 sm:p-6 space-y-3.5 text-[#13221B]">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-lg sm:text-xl tracking-[-0.02em] text-[#13221B]">
                    {photo.caption}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 font-mono-tech text-[11px] text-[#5A6E63]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#B55D2D]" />
                      {photo.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#1E4D3B]" />
                      {photo.date}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                  {photo.elevation}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#2C3F35]">{photo.story}</p>

              {photo.relatedProjectId && onOpenProject && (
                <div className="pt-2 border-t border-[#13221B]/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenProject(photo.relatedProjectId!)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1E4D3B] hover:bg-[#2D6A4F] active:scale-95 text-[#F4F1EA] text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>{viewRelatedLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
