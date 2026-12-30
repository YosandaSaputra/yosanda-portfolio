import { useState, useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from 'framer-motion';
import { Mountain, X } from 'lucide-react';
import type { FieldPhoto, UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

interface FieldworkCollageProps {
  labels: UILabels['collage'];
  photos: FieldPhoto[];
}

export function FieldworkCollage({ labels, photos }: FieldworkCollageProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileFieldworkCollage labels={labels} photos={photos} />
  ) : (
    <DesktopFieldworkCollage labels={labels} photos={photos} />
  );
}

/**
 * Exact original deploy (c2b8361) Desktop Fieldwork Collage:
 * Direct scroll spread + spring whileHover straightening (rotate: 0, scale: 1.03, y lift, zIndex: 20).
 */
function DesktopFieldworkCollage({ labels, photos }: FieldworkCollageProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const selectedPhoto = selectedPhotoId
    ? photos.find((p) => p.id === selectedPhotoId) ?? null
    : null;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const spreadProgress = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  useEffect(() => {
    if (!selectedPhotoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhotoId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhotoId]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-topo-light text-[#13221B] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#13221B]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#13221B]">
              {labels.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#485B51] max-w-xl">{labels.sub}</p>
          </div>
          <span className="font-mono-tech text-xs text-[#5A6E63]">{labels.hint}</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {photos.map((photo, idx) => (
            <DesktopFieldPlateCard
              key={photo.id}
              photo={photo}
              index={idx}
              spreadProgress={spreadProgress}
              onSelect={() => setSelectedPhotoId(photo.id)}
            />
          ))}
        </div>
      </div>

      <FieldLightbox selectedPhoto={selectedPhoto} onClose={() => setSelectedPhotoId(null)} />
    </section>
  );
}

interface FieldPlateCardProps {
  photo: FieldPhoto;
  index: number;
  spreadProgress: MotionValue<number>;
  onSelect: () => void;
}

function DesktopFieldPlateCard({ photo, index, spreadProgress, onSelect }: FieldPlateCardProps) {
  const initialY = (index % 2 === 0 ? 45 : 70) + photo.offsetY;
  const y = useTransform(spreadProgress, [0, 1], [initialY, photo.offsetY]);
  const rotate = useTransform(spreadProgress, [0, 1], [photo.rotate * 2.4, photo.rotate]);
  const scale = useTransform(spreadProgress, [0, 1], [0.9, 1]);

  return (
    <motion.button
      type="button"
      style={{ y, rotate, scale }}
      whileHover={{ rotate: 0, scale: 1.03, y: photo.offsetY - 6, zIndex: 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={onSelect}
      className="group relative text-left bg-white p-2.5 sm:p-3 rounded-2xl border border-[#13221B]/12 shadow-[0_14px_34px_rgba(19,34,27,0.1)] hover:shadow-[0_24px_48px_rgba(19,34,27,0.18)] cursor-pointer will-change-transform"
    >
      <div className="aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#111E18]">
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="pt-3 pb-1 px-1 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="font-bold text-xs sm:text-sm text-[#13221B] truncate">
            {photo.caption}
          </div>
          <div className="text-[11px] text-[#485B51] truncate">{photo.location}</div>
        </div>
        <span className="shrink-0 font-mono-tech text-[10px] text-[#B55D2D] font-medium mt-0.5">
          {photo.elevation}
        </span>
      </div>
    </motion.button>
  );
}

/**
 * Dedicated Mobile Fieldwork Collage (<640px — identical on iOS & Android):
 * One-shot GPU CSS polaroid spread triggered once on enter (zero per-pixel JS scroll-scrubbing,
 * locked 60/120fps even in Low Power Mode) + instant 1-tap lightbox.
 */
function MobileFieldworkCollage({ labels, photos }: FieldworkCollageProps) {
  const { ref: gridRef, inView } = useInViewOnce<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -24px 0px',
  });
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const selectedPhoto = selectedPhotoId
    ? photos.find((p) => p.id === selectedPhotoId) ?? null
    : null;

  useEffect(() => {
    if (!selectedPhotoId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhotoId(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedPhotoId]);

  return (
    <section className="relative bg-topo-light text-[#13221B] py-12 px-4 border-t border-[#13221B]/10 overflow-x-clip">
      <div className="max-w-6xl mx-auto space-y-7">
        <div className="flex flex-col gap-2">
          <div className="space-y-1">
            <h2 className="font-extrabold text-2xl tracking-[-0.03em] text-[#13221B]">
              {labels.heading}
            </h2>
            <p className="text-xs leading-relaxed text-[#485B51]">{labels.sub}</p>
          </div>
          <span className="font-mono-tech text-[11px] text-[#5A6E63]">{labels.hint}</span>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 gap-3">
          {photos.map((photo, idx) => {
            const finalRot = Number((photo.rotate * 0.55).toFixed(2));
            const startRot = Number((photo.rotate * 2.1).toFixed(2));
            const startX = idx % 2 === 0 ? 14 : -14;
            return (
              <div
                key={photo.id}
                className="transform-gpu will-change-transform transition-[transform,opacity] duration-[680ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transitionDelay: `${idx * 65}ms`,
                  opacity: inView ? 1 : 0,
                  transform: inView
                    ? `translate3d(0px, 0px, 0) rotate(${finalRot}deg) scale(1)`
                    : `translate3d(${startX}px, 28px, 0) rotate(${startRot}deg) scale(0.9)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedPhotoId(photo.id)}
                  className="block w-full text-left bg-white p-1.5 rounded-2xl border border-[#13221B]/12 shadow-[0_10px_24px_rgba(19,34,27,0.09)] active:scale-[0.98] transition-transform duration-150 touch-manipulation cursor-pointer"
                >
                  <div className="pointer-events-none aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#111E18]">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="pointer-events-none pt-2 pb-1 px-1 space-y-0.5">
                    <div className="font-bold text-[11.5px] text-[#13221B] truncate">
                      {photo.caption}
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] text-[#485B51] truncate">{photo.location}</span>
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

      <FieldLightbox selectedPhoto={selectedPhoto} onClose={() => setSelectedPhotoId(null)} />
    </section>
  );
}

function FieldLightbox({
  selectedPhoto,
  onClose,
}: {
  selectedPhoto: FieldPhoto | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#0B1410]/88 backdrop-blur-md flex items-center justify-center p-4 overscroll-contain"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-[#F5F3EC] rounded-3xl overflow-hidden shadow-2xl border border-[#F4F1EA]/20"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0B1410]/82 text-[#F4F1EA] flex items-center justify-center hover:bg-[#2D6A4F] active:scale-95 transition-all touch-manipulation cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="w-full max-h-[75vh] object-contain bg-[#0B1410]"
            />
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-base text-[#13221B]">{selectedPhoto.caption}</div>
                <div className="text-xs text-[#485B51]">{selectedPhoto.location}</div>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-2.5 py-1 rounded-full bg-[#1E4D3B]/10 text-[#1E4D3B]">
                <Mountain className="w-3.5 h-3.5" />
                {selectedPhoto.elevation}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
