import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowUpRight, Sparkles, MapPin } from 'lucide-react';
import { PROFILE, type UILabels } from '../data/portfolio';
import { useIsMobile } from '../hooks/useIsMobile';
import { useInViewOnce } from '../hooks/useInViewOnce';

interface AboutSectionProps {
  labels: UILabels['about'];
  onExplorePortfolio: () => void;
}

interface AlphaMask {
  width: number;
  height: number;
  naturalWidth: number;
  naturalHeight: number;
  data: Uint8ClampedArray;
}

export function AboutSection({ labels, onExplorePortfolio }: AboutSectionProps) {
  const isMobile = useIsMobile();
  const { ref: mobileSectionRef, inView: mobileInView } = useInViewOnce<HTMLElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px',
  });
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const alphaMaskRef = useRef<AlphaMask | null>(null);
  const touchActiveOnSubjectRef = useRef(false);

  const [lensPos, setLensPos] = useState({ x: 50, y: 42 });
  const [isScanning, setIsScanning] = useState(false);
  const [pinnedScan, setPinnedScan] = useState(false);
  const [isHoveringSubject, setIsHoveringSubject] = useState(false);

  // Build lightweight offscreen alpha mask once portrait PNG loads so transparent background never triggers scan
  const buildAlphaMask = useCallback((img: HTMLImageElement) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const sampleW = 160;
    const sampleH = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * sampleW));
    const canvas = document.createElement('canvas');
    canvas.width = sampleW;
    canvas.height = sampleH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    try {
      ctx.drawImage(img, 0, 0, sampleW, sampleH);
      const imageData = ctx.getImageData(0, 0, sampleW, sampleH);
      alphaMaskRef.current = {
        width: sampleW,
        height: sampleH,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        data: imageData.data,
      };
    } catch {
      alphaMaskRef.current = null;
    }
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      buildAlphaMask(img);
    }
  }, [buildAlphaMask]);

  // Exact hit-test against non-transparent silhouette pixels inside object-contain object-bottom box
  const hitTestPortrait = useCallback((clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame) return { hit: false, xPct: 50, yPct: 50 };
    const rect = frame.getBoundingClientRect();
    const relX = clientX - rect.left;
    const relY = clientY - rect.top;
    const xPct = Math.max(0, Math.min(100, (relX / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, (relY / rect.height) * 100));

    const mask = alphaMaskRef.current;
    if (!mask) {
      // Fallback before mask is ready: assume inside frame
      return { hit: relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height, xPct, yPct };
    }

    // Compute exact rendered bounds for object-contain + object-bottom
    const imgRatio = mask.naturalWidth / mask.naturalHeight;
    const boxRatio = rect.width / rect.height;
    let drawW: number;
    let drawH: number;
    if (imgRatio > boxRatio) {
      drawW = rect.width;
      drawH = rect.width / imgRatio;
    } else {
      drawH = rect.height;
      drawW = rect.height * imgRatio;
    }
    const offsetX = (rect.width - drawW) / 2;
    const offsetY = rect.height - drawH; // object-bottom

    const localX = relX - offsetX;
    const localY = relY - offsetY;
    if (localX < 0 || localX > drawW || localY < 0 || localY > drawH) {
      return { hit: false, xPct, yPct };
    }

    const px = Math.min(mask.width - 1, Math.max(0, Math.floor((localX / drawW) * mask.width)));
    const py = Math.min(mask.height - 1, Math.max(0, Math.floor((localY / drawH) * mask.height)));
    const alpha = mask.data[(py * mask.width + px) * 4 + 3];
    return { hit: alpha > 24, xPct, yPct };
  }, []);

  // Native non-passive touch listeners: lock page scroll ONLY when finger starts on opaque portrait pixels!
  // Touching transparent removed-background areas lets the page scroll normally with zero interference.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const { hit, xPct, yPct } = hitTestPortrait(t.clientX, t.clientY);
      if (hit) {
        touchActiveOnSubjectRef.current = true;
        e.preventDefault();
        setLensPos({ x: xPct, y: yPct });
        setIsScanning(true);
        setPinnedScan(false);
      } else {
        touchActiveOnSubjectRef.current = false;
        setIsScanning(false);
        setPinnedScan(false);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchActiveOnSubjectRef.current || e.touches.length !== 1) return;
      // Block vertical & horizontal page scroll while dragging across the portrait
      e.preventDefault();
      const t = e.touches[0];
      const { hit, xPct, yPct } = hitTestPortrait(t.clientX, t.clientY);
      if (hit) {
        setLensPos({ x: xPct, y: yPct });
        setIsScanning(true);
      } else {
        // Finger moved into transparent background -> hide scan lens cleanly
        setIsScanning(false);
      }
    };

    const onTouchEnd = () => {
      if (touchActiveOnSubjectRef.current) {
        touchActiveOnSubjectRef.current = false;
        setIsScanning(false);
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [hitTestPortrait]);

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const { hit, xPct, yPct } = hitTestPortrait(e.clientX, e.clientY);
    setIsHoveringSubject(hit);
    if (hit) {
      setLensPos({ x: xPct, y: yPct });
      setIsScanning(true);
    } else if (!pinnedScan) {
      setIsScanning(false);
    }
  };

  const handleMouseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const { hit, xPct, yPct } = hitTestPortrait(e.clientX, e.clientY);
    if (!hit) {
      setPinnedScan(false);
      setIsScanning(false);
      return;
    }
    setLensPos({ x: xPct, y: yPct });
    setPinnedScan((prev) => !prev);
  };

  const activeLens = isScanning || pinnedScan;
  const tiltX = activeLens ? (50 - lensPos.y) * 0.12 : 0;
  const tiltY = activeLens ? (lensPos.x - 50) * 0.12 : 0;
  const isIndonesian = labels.lensHintIdle.toLowerCase().includes('kursor');
  const mobileLensHint = isIndonesian
    ? 'Sentuh & geser pada foto untuk lensa monokrom'
    : 'Touch & drag portrait for monochrome lens';

  const mobileReveal = (delayMs: number) =>
    isMobile
      ? {
          transition: `transform 580ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, opacity 520ms ease-out ${delayMs}ms`,
          opacity: mobileInView ? 1 : 0,
          transform: mobileInView ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(0, 18px, 0) scale(0.97)',
        }
      : undefined;

  return (
    <section
      id="about"
      ref={isMobile ? mobileSectionRef : undefined}
      className="relative scroll-mt-20 bg-topo-dark pt-12 pb-14 sm:pt-32 sm:pb-24 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={isMobile ? false : { opacity: 0, y: 24 }}
          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={mobileReveal(0)}
          className="text-center font-extrabold text-2xl sm:text-5xl tracking-[-0.03em] text-[#F4F1EA] mb-8 sm:mb-16"
        >
          {labels.heading}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-8 items-center">
          {/* Left Column: Identity & Primary Action */}
          <motion.div
            initial={isMobile ? false : { opacity: 0, x: -24 }}
            whileInView={isMobile ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={mobileReveal(140)}
            className="lg:col-span-4 space-y-4 sm:space-y-5 text-center lg:text-left order-2 lg:order-1"
          >
            <h3 className="font-extrabold text-2xl sm:text-4xl leading-[1.1] tracking-[-0.03em] text-[#F4F1EA]">
              <span className="text-[#499F78] block text-lg sm:text-2xl font-bold mb-1">
                {labels.greeting}
              </span>
              Yosanda Rifky
              <span className="block">Saputra</span>
            </h3>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#B6C5BC] max-w-md mx-auto lg:mx-0">
              {labels.headline}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href={PROFILE.cvUrl}
                download="CV_Yosanda_Rifky_Saputra.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D6A4F] hover:bg-[#3A8161] active:scale-95 text-[#F4F1EA] text-sm font-semibold transition-all shadow-[0_8px_22px_rgba(45,106,79,0.35)]"
              >
                <Download className="w-4 h-4" />
                <span>{labels.downloadCv}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#9FB0A6] px-3 py-2 rounded-full border border-[#F4F1EA]/12 bg-[#111E18]/80">
                <MapPin className="w-3.5 h-3.5 text-[#D97736]" />
                <span>Yogyakarta, ID</span>
              </span>
            </div>
          </motion.div>

          {/* Center Column: Alpha-Masked Cutout Portrait (scan active ONLY on opaque silhouette pixels) */}
          <motion.div
            initial={isMobile ? false : { opacity: 0, scale: 0.96 }}
            whileInView={isMobile ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: '900px', ...mobileReveal(70) }}
            className="lg:col-span-4 flex flex-col items-center order-1 lg:order-2"
          >
            <div
              ref={frameRef}
              onPointerMove={handleMouseMove}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  setIsHoveringSubject(false);
                  setIsScanning(false);
                }
              }}
              onClick={handleMouseClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPinnedScan((prev) => !prev);
                }
              }}
              aria-label="Interactive portrait with editorial spotlight lens"
              style={{
                transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
                transition: 'transform 180ms ease-out',
              }}
              className={`relative w-full max-w-[235px] min-[390px]:max-w-[255px] sm:max-w-[340px] aspect-[4/5] select-none group bg-transparent will-change-transform ${
                isHoveringSubject || activeLens ? 'cursor-crosshair' : 'cursor-default'
              }`}
            >
              {/* Base Transparent Portrait */}
              <img
                ref={imgRef}
                src="/images/profile-cutout.webp"
                alt="Yosanda Rifky Saputra portrait"
                decoding="async"
                onLoad={(e) => buildAlphaMask(e.currentTarget)}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] pointer-events-none"
              />

              {/* Revealed High-Contrast Editorial Monochrome Lens — masked strictly to the portrait silhouette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-150 overflow-hidden"
                style={{
                  opacity: activeLens ? 1 : 0,
                  clipPath: `circle(88px at ${lensPos.x}% ${lensPos.y}%)`,
                  WebkitMaskImage: "url('/images/profile-cutout.webp')",
                  maskImage: "url('/images/profile-cutout.webp')",
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskPosition: 'bottom center',
                  maskPosition: 'bottom center',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                }}
              >
                <img
                  src="/images/profile-cutout.webp"
                  alt=""
                  className="w-full h-full object-contain object-bottom grayscale contrast-[1.38] brightness-[1.06]"
                />
                {/* Fine editorial crosshair grid confined strictly inside portrait silhouette */}
                <svg
                  viewBox="0 0 320 400"
                  className="absolute inset-0 w-full h-full opacity-45"
                  fill="none"
                >
                  <g stroke="#F4F1EA" strokeOpacity="0.4" strokeWidth="0.75">
                    <line x1="160" y1="0" x2="160" y2="400" strokeDasharray="3 6" />
                    <line x1="0" y1="160" x2="320" y2="160" strokeDasharray="3 6" />
                    <circle cx="160" cy="160" r="88" stroke="#D97736" strokeOpacity="0.55" />
                  </g>
                </svg>
              </div>

              {/* Clean Optical Lens Ring — masked to portrait area so ring never floats over removed background */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-150"
                style={{
                  opacity: activeLens ? 1 : 0,
                  WebkitMaskImage: "url('/images/profile-cutout.webp')",
                  maskImage: "url('/images/profile-cutout.webp')",
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  WebkitMaskPosition: 'bottom center',
                  maskPosition: 'bottom center',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                }}
              >
                <div
                  className="absolute"
                  style={{
                    left: `${lensPos.x}%`,
                    top: `${lensPos.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <div className="w-[176px] h-[176px] rounded-full border border-[#F4F1EA]/60 shadow-[0_0_24px_rgba(217,119,54,0.25)] relative">
                    <span className="absolute top-1/2 -left-2 w-2.5 h-px bg-[#D97736]" />
                    <span className="absolute top-1/2 -right-2 w-2.5 h-px bg-[#D97736]" />
                    <span className="absolute left-1/2 -top-2 h-2.5 w-px bg-[#D97736]" />
                    <span className="absolute left-1/2 -bottom-2 h-2.5 w-px bg-[#D97736]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2.5 sm:mt-3 flex items-center gap-1.5 sm:gap-2 font-mono-tech text-[10.5px] sm:text-[11px] text-[#9FB0A6] text-center">
              <Sparkles className="w-3.5 h-3.5 text-[#D97736] shrink-0" />
              <span>
                {isMobile
                  ? mobileLensHint
                  : pinnedScan
                    ? labels.lensHintLocked
                    : labels.lensHintIdle}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Explore CTA */}
          <motion.div
            initial={isMobile ? false : { opacity: 0, x: 24 }}
            whileInView={isMobile ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={mobileReveal(210)}
            className="lg:col-span-4 space-y-4 sm:space-y-5 text-center lg:text-left order-3"
          >
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#D7DFD9]">
              {labels.bio1}
            </p>
            <p className="text-sm leading-relaxed text-[#9FB0A6]">{labels.bio2}</p>

            <div className="pt-2 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={onExplorePortfolio}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111E18] hover:bg-[#192C23] active:scale-95 text-[#F4F1EA] border border-[#499F78]/45 text-sm font-semibold transition-all cursor-pointer"
              >
                <span>{labels.viewProjects}</span>
                <ArrowUpRight className="w-4 h-4 text-[#D97736]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
