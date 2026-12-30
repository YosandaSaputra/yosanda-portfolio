import { useRef, useState } from 'react';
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
  const [canopyParted, setCanopyParted] = useState(false);

  // offset ['start start', 'end end'] maps 0..1 EXACTLY to the sticky travel window
  // so every animation completes cleanly right before sticky releases into #about (zero jank/stutter)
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

  // Dissolve cleanly to #0B1410 at the end of the sticky window so #about enters seamlessly
  const canopyFade = useTransform(scrollYProgress, [0.68, 1], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    tapOriginRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = tapOriginRef.current;
    tapOriginRef.current = null;
    if (!start) return;
    // Ignore drags/scrolls — toggle canopy only on an intentional stationary tap
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10) {
      setCanopyParted((prev) => !prev);
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[155svh] sm:h-[185vh] w-full bg-[#0B1410]"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="sticky top-0 h-[100svh] sm:h-screen w-full overflow-hidden"
      >
        {/* Layer 1: Background Landscape (zero CSS filters on animated img for 60fps mobile scroll) */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/48 via-transparent to-[#0B1410]/82" />
        </motion.div>

        {/* Layer 2: Giant Editorial Display Type BEHIND Yosanda's silhouette */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-[17svh] sm:justify-center sm:pt-0 px-4 text-center pointer-events-none select-none transform-gpu will-change-transform"
        >
          <div className="absolute w-[min(92vw,860px)] h-52 rounded-full bg-[radial-gradient(closest-side,rgba(11,20,16,0.42),transparent)] -z-10" />

          <motion.p
            animate={canopyParted ? { y: -4, scale: 1.03 } : { y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="mb-3 sm:mb-4 font-mono-tech text-[9.5px] min-[375px]:text-[10.5px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.22em] uppercase text-[#F4F1EA] bg-[#0B1410]/68 border border-[#F4F1EA]/20 px-3 sm:px-4 py-1.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.3)] max-w-[92vw]"
          >
            {labels.tagline}
          </motion.p>
          <motion.h1
            animate={canopyParted ? { scale: 1.05 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#F4F1EA] [text-shadow:0_12px_32px_rgba(11,20,16,0.78)] text-[clamp(2.35rem,11.5vw,8.8rem)]"
          >
            YOSANDA
            <span className="block">RIFKY</span>
          </motion.h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout */}
        <motion.div
          style={{ scale: subjectScale, y: subjectY }}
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
        <HeroCanopyCurtain scrollYProgress={scrollYProgress} isParted={canopyParted} />

        {/* Bottom seamless dissolve into Dark Canopy About Section */}
        <div className="absolute inset-x-0 bottom-0 h-44 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/65 to-transparent pointer-events-none" />
        <motion.div
          style={{ opacity: canopyFade }}
          className="absolute inset-0 z-30 bg-[#0B1410] pointer-events-none will-change-[opacity]"
        />

        {/* Corner Metadata & Scroll Prompt */}
        <motion.div
          style={{ opacity: hintOpacity }}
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
