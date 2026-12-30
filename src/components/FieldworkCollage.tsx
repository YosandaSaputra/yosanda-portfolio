import { useState, useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from 'framer-motion';
import { Mountain, X } from 'lucide-react';
import type { FieldPhoto, UILabels } from '../data/portfolio';

interface FieldworkCollageProps {
  labels: UILabels['collage'];
  photos: FieldPhoto[];
}

export function FieldworkCollage({ labels, photos }: FieldworkCollageProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const selectedPhoto = selectedPhotoId
    ? photos.find((p) => p.id === selectedPhotoId) ?? null
    : null;

  // Identical smooth scroll-linked card spread on iOS, Android, and desktop.
  // Offset ['start 95%', 'center 58%'] ensures all cards settle cleanly while visible in mobile & desktop viewports.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 95%', 'center 58%'],
  });

  // Critically damped micro-spring removes mobile scroll jitter with zero bounce
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 42,
    mass: 1,
    restDelta: 0.0005,
  });

  const spreadProgress = useTransform(smoothScroll, [0.05, 0.92], [0, 1]);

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
    <section
      ref={sectionRef}
      className="relative bg-topo-light text-[#13221B] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#13221B]/10 overflow-x-clip"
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

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7 pb-4">
          {photos.map((photo, idx) => (
            <FieldPlateCard
              key={photo.id}
              photo={photo}
              index={idx}
              spreadProgress={spreadProgress}
              onSelect={() => setSelectedPhotoId(photo.id)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhotoId(null)}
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
                onClick={() => setSelectedPhotoId(null)}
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
    </section>
  );
}

interface FieldPlateCardProps {
  photo: FieldPhoto;
  index: number;
  spreadProgress: MotionValue<number>;
  onSelect: () => void;
}

function FieldPlateCard({ photo, index, spreadProgress, onSelect }: FieldPlateCardProps) {
  // Keep scroll-linked transform strictly on outer motion.div so it never conflicts with tap/hover on button
  const startY = (index % 2 === 0 ? 28 : 44) + photo.offsetY;
  const y = useTransform(spreadProgress, [0, 1], [startY, photo.offsetY]);
  const rotate = useTransform(spreadProgress, [0, 1], [photo.rotate * 1.9, photo.rotate]);
  const scale = useTransform(spreadProgress, [0, 1], [0.94, 1]);

  return (
    <motion.div
      style={{
        y,
        rotate,
        scale,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
      className="relative hover:z-20 transform-gpu will-change-transform"
    >
      <button
        type="button"
        onClick={onSelect}
        className="group block w-full text-left bg-white p-2 sm:p-3 rounded-2xl border border-[#13221B]/12 shadow-[0_14px_34px_rgba(19,34,27,0.1)] hover:shadow-[0_24px_48px_rgba(19,34,27,0.18)] hover:-translate-y-1.5 active:scale-[0.985] transition-[transform,box-shadow,border-color] duration-200 touch-manipulation cursor-pointer"
      >
        <div className="pointer-events-none aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#111E18]">
          <img
            src={photo.src}
            alt={photo.caption}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="pointer-events-none pt-2.5 pb-1 px-1 flex flex-col min-[380px]:flex-row items-start justify-between gap-1 min-[380px]:gap-2">
          <div className="min-w-0 w-full">
            <div className="font-bold text-xs sm:text-sm text-[#13221B] truncate">
              {photo.caption}
            </div>
            <div className="text-[11px] text-[#485B51] truncate">{photo.location}</div>
          </div>
          <span className="shrink-0 font-mono-tech text-[10px] text-[#B55D2D] font-medium min-[380px]:mt-0.5">
            {photo.elevation}
          </span>
        </div>
      </button>
    </motion.div>
  );
}
