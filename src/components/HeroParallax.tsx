import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { type UILabels } from '../data/portfolio';
import { HeroCanopyCurtain } from './HeroCanopyCurtain';

interface HeroParallaxProps {
  labels: UILabels['hero'];
  onScrollToAbout: () => void;
}

export function HeroParallax({ labels, onScrollToAbout }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tapOriginRef = useRef<{ x: number; y: number } | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  // On mobile: canopy opens smoothly on page entry and toggles gently on tap
  const [mobileCanopyOpen, setMobileCanopyOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const t = window.setTimeout(() => setMobileCanopyOpen(true), 160);
    return () => window.clearTimeout(t);
  }, [isMobile]);

  // Desktop-only scroll parallax (mobile uses native 100svh scroll with zero sticky trap!)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  const textY = useTransform(scrollYProgress, [0, 0.7, 1], ['0%', '-10%', '-18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65, 0.96], [1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.75], [0.98, 1.04]);

  const subjectScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  const canopyFade = useTransform(scrollYProgress, [0.68, 1], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    tapOriginRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = tapOriginRef.current;
    tapOriginRef.current = null;
    if (!start || !isMobile) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10) {
      setMobileCanopyOpen((prev) => !prev);
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[100svh] sm:h-[185vh] w-full bg-[#0B1410]"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative h-[100svh] sm:sticky sm:top-0 sm:h-screen w-full overflow-hidden"
      >
        {/* Layer 1: Background Landscape */}
        <motion.div
          style={isMobile ? undefined : { scale: bgScale, y: bgY }}
          initial={isMobile ? { scale: 1.07 } : false}
          animate={isMobile ? { scale: mobileCanopyOpen ? 1 : 1.05 } : undefined}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 transform-gpu will-change-transform"
        >
          <img
            src="/images/hero-landscape.jpg"
            alt="Yosanda wearing a Forestry jacket overlooking an Indonesian reservoir and mountain ridge"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0B1410]/22" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/48 via-transparent to-[#0B1410]/86" />
        </motion.div>

        {/* Layer 2: Giant Editorial Display Type BEHIND Yosanda's silhouette */}
        <motion.div
          style={isMobile ? undefined : { y: textY, opacity: textOpacity, scale: textScale }}
          initial={isMobile ? { opacity: 0, y: 22, scale: 0.94 } : false}
          animate={
            isMobile
              ? mobileCanopyOpen
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0.78, y: 12, scale: 0.95 }
              : undefined
          }
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-[17svh] sm:justify-center sm:pt-0 px-4 text-center pointer-events-none select-none transform-gpu will-change-transform"
        >
          <div className="absolute w-[min(92vw,860px)] h-52 rounded-full bg-[radial-gradient(closest-side,rgba(11,20,16,0.42),transparent)] -z-10" />

          <p className="mb-3 sm:mb-4 font-mono-tech text-[9.5px] min-[375px]:text-[10.5px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.22em] uppercase text-[#F4F1EA] bg-[#0B1410]/68 border border-[#F4F1EA]/20 px-3 sm:px-4 py-1.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.3)] max-w-[92vw]">
            {labels.tagline}
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#F4F1EA] [text-shadow:0_12px_32px_rgba(11,20,16,0.78)] text-[clamp(2.35rem,11.5vw,8.8rem)]">
            YOSANDA
            <span className="block">RIFKY</span>
          </h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout */}
        <motion.div
          style={isMobile ? undefined : { scale: subjectScale, y: subjectY }}
          initial={isMobile ? { scale: 1.08 } : false}
          animate={isMobile ? { scale: mobileCanopyOpen ? 1 : 1.06 } : undefined}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-20 pointer-events-none transform-gpu will-change-transform"
        >
          <img
            src="/images/hero-subject.png"
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Layer 3.5: Botanical Forest-Edge Framing */}
        <HeroCanopyCurtain
          scrollYProgress={scrollYProgress}
          mobileOpen={mobileCanopyOpen}
        />

        {/* Bottom seamless dissolve into Dark Canopy About Section */}
        <div className="absolute inset-x-0 bottom-0 h-44 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/65 to-transparent pointer-events-none" />
        {!isMobile && (
          <motion.div
            style={{ opacity: canopyFade }}
            className="absolute inset-0 z-30 bg-[#0B1410] pointer-events-none will-change-[opacity]"
          />
        )}

        {/* Corner Metadata & Scroll Prompt */}
        <motion.div
          style={isMobile ? undefined : { opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-6 sm:bottom-7 z-40 max-w-6xl mx-auto px-6 flex items-end justify-between text-[#F4F1EA]"
        >
          <div className="hidden sm:block font-mono-tech text-xs text-[#F4F1EA]/85 space-y-0.5">
            <div>{labels.leftTop}</div>
            <div className="text-[#9FB0A6]">{labels.leftSub}</div>
          </div>

          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onScrollToAbout();
            }}
            className="mx-auto sm:mx-0 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B1410]/78 border border-[#F4F1EA]/20 text-[11px] sm:text-xs font-mono-tech font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#F4F1EA] hover:border-[#499F78] active:scale-95 transition-all cursor-pointer"
          >
            <span>{labels.scrollCta}</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#D97736] animate-bounce" />
          </button>

          <div className="hidden sm:block font-mono-tech text-xs text-right text-[#F4F1EA]/85 space-y-0.5">
            <div>{labels.rightTop}</div>
            <div className="text-[#9FB0A6]">{labels.rightSub}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
