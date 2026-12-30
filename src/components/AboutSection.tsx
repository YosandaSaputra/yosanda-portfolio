import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowUpRight, Sparkles, MapPin } from 'lucide-react';
import { PROFILE, type UILabels } from '../data/portfolio';

interface AboutSectionProps {
  labels: UILabels['about'];
  onExplorePortfolio: () => void;
}

export function AboutSection({ labels, onExplorePortfolio }: AboutSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [lensPos, setLensPos] = useState({ x: 50, y: 42 });
  const [isScanning, setIsScanning] = useState(false);
  const [pinnedScan, setPinnedScan] = useState(false);

  const updateLensFromClient = (clientX: number, clientY: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y });
    if (!isScanning) setIsScanning(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' && e.buttons === 0 && !isScanning) return;
    updateLensFromClient(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    if (e.pointerType !== 'mouse') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore pointer capture failure
      }
      const dist = Math.hypot(x - lensPos.x, y - lensPos.y);
      if (pinnedScan && dist < 10) {
        setPinnedScan(false);
        setIsScanning(false);
        return;
      }
      setLensPos({ x, y });
      setIsScanning(true);
      setPinnedScan(true);
      return;
    }
    setLensPos({ x, y });
    if (!isScanning) setIsScanning(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
    }
  };

  const activeLens = isScanning || pinnedScan;
  // Subtle 3D magnetic tilt responding to pointer position
  const tiltX = activeLens ? (50 - lensPos.y) * 0.12 : 0;
  const tiltY = activeLens ? (lensPos.x - 50) * 0.12 : 0;

  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-topo-dark pt-20 pb-18 sm:pt-32 sm:pb-24 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F4F1EA] mb-12 sm:mb-16"
        >
          {labels.heading}
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Identity & Primary Action */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-5 text-center lg:text-left order-2 lg:order-1"
          >
            <h3 className="font-extrabold text-3xl sm:text-4xl leading-[1.1] tracking-[-0.03em] text-[#F4F1EA]">
              <span className="text-[#499F78] block text-xl sm:text-2xl font-bold mb-1">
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

          {/* Center Column: Transparent Cutout Portrait with Subtle 3D Tilt & Editorial Monochrome Lens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: '900px' }}
            className="lg:col-span-4 flex flex-col items-center order-1 lg:order-2"
          >
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setIsScanning(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setIsScanning(false);
              }}
              onClick={(e) => {
                if (e.detail === 0 || window.matchMedia('(hover: hover)').matches) {
                  setPinnedScan((prev) => !prev);
                }
              }}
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
              className="relative w-full max-w-[300px] sm:max-w-[340px] aspect-[4/5] cursor-crosshair select-none touch-none group bg-transparent will-change-transform"
            >
              {/* Base Transparent Portrait */}
              <img
                src="/images/profile-cutout.png"
                alt="Yosanda Rifky Saputra portrait"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
              />

              {/* Revealed High-Contrast Editorial Monochrome + Warm Studio Rim Lens */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-200 overflow-hidden"
                style={{
                  opacity: activeLens ? 1 : 0,
                  clipPath: `circle(88px at ${lensPos.x}% ${lensPos.y}%)`,
                }}
              >
                <img
                  src="/images/profile-cutout.png"
                  alt=""
                  className="w-full h-full object-contain object-bottom grayscale contrast-[1.38] brightness-[1.06]"
                />
                {/* Fine editorial crosshair grid inside lens (no campus coordinates) */}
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

              {/* Clean Optical Lens Ring Following Cursor */}
              <div
                aria-hidden="true"
                className="absolute pointer-events-none transition-opacity duration-200"
                style={{
                  left: `${lensPos.x}%`,
                  top: `${lensPos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  opacity: activeLens ? 1 : 0,
                }}
              >
                <div className="w-[176px] h-[176px] rounded-full border border-[#F4F1EA]/55 shadow-[0_0_28px_rgba(217,119,54,0.22)] relative">
                  <span className="absolute top-1/2 -left-2 w-2.5 h-px bg-[#D97736]" />
                  <span className="absolute top-1/2 -right-2 w-2.5 h-px bg-[#D97736]" />
                  <span className="absolute left-1/2 -top-2 h-2.5 w-px bg-[#D97736]" />
                  <span className="absolute left-1/2 -bottom-2 h-2.5 w-px bg-[#D97736]" />
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 font-mono-tech text-[11px] text-[#9FB0A6] text-center">
              <Sparkles className="w-3.5 h-3.5 text-[#D97736] shrink-0" />
              <span>{pinnedScan ? labels.lensHintLocked : labels.lensHintIdle}</span>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Explore CTA */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-5 text-center lg:text-left order-3"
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
