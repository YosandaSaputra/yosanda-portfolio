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
  const [canopyParted, setCanopyParted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Layered depth choreography:
  // Layer 1 (Background): reservoir & misty mountain ridge
  // Layer 2 (Midground): giant display typography rising behind the KEHUTANAN jacket
  // Layer 3 (Subject): pixel-aligned bucket hat & KEHUTANAN jacket cutout
  const bgScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.09]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const textY = useTransform(scrollYProgress, [0, 0.5, 0.92], ['6%', '-16%', '-34%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.12, 0.72, 0.96], [0.85, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.55], [0.95, 1.06]);

  const subjectScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.11]);
  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const canopyFade = useTransform(scrollYProgress, [0.55, 0.98], [0, 1]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[155vh] sm:h-[195vh] w-full bg-[#0B1410]"
    >
      <div
        onClick={() => setCanopyParted((prev) => !prev)}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden"
      >
        {/* Layer 1: Background Landscape (Reservoir, Hills, Misty Ridge) */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/hero-landscape.jpg"
            alt="Yosanda wearing a Forestry jacket overlooking an Indonesian reservoir and mountain ridge"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.06] saturate-[0.92]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/45 via-transparent to-[#0B1410]/80" />
        </motion.div>

        {/* Layer 2: Giant Editorial Display Type BEHIND Yosanda's silhouette */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-start pt-[17dvh] sm:justify-center sm:pt-0 px-4 text-center pointer-events-none select-none will-change-transform"
        >
          <div className="absolute w-[min(92vw,900px)] h-56 rounded-full bg-[#0B1410]/32 blur-3xl -z-10" />

          <p className="mb-3 sm:mb-4 font-mono-tech text-[9.5px] min-[375px]:text-[10.5px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.22em] uppercase text-[#F4F1EA] bg-[#0B1410]/55 backdrop-blur-sm border border-[#F4F1EA]/20 px-3 sm:px-4 py-1.5 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.3)] max-w-[92vw]">
            {labels.tagline}
          </p>
          <motion.h1
            animate={canopyParted ? { scale: 1.04 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#F4F1EA] drop-shadow-[0_14px_38px_rgba(11,20,16,0.72)] text-[clamp(2.35rem,11.5vw,8.8rem)]"
          >
            YOSANDA
            <span className="block">RIFKY</span>
          </motion.h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout (Bucket Hat + KEHUTANAN Jacket) */}
        <motion.div
          style={{ scale: subjectScale, y: subjectY }}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <img
            src="/images/hero-subject.png"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center brightness-[0.84] contrast-[1.06]"
          />
        </motion.div>

        {/* Layer 3.5: Refined Botanical Forest-Edge Framing (parts & fades smoothly on scroll or tap) */}
        <HeroCanopyCurtain scrollYProgress={scrollYProgress} isParted={canopyParted} />

        {/* Bottom seamless dissolve into Dark Canopy About Section */}
        <div className="absolute inset-x-0 bottom-0 h-44 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/65 to-transparent pointer-events-none" />
        <motion.div
          style={{ opacity: canopyFade }}
          className="absolute inset-0 z-30 bg-[#0B1410] pointer-events-none"
        />

        {/* Corner Metadata & Scroll Prompt (General personal portfolio — no campus coords) */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-7 z-40 max-w-6xl mx-auto px-6 flex items-end justify-between text-[#F4F1EA]"
        >
          <div className="hidden sm:block font-mono-tech text-xs text-[#F4F1EA]/85 space-y-0.5">
            <div>{labels.leftTop}</div>
            <div className="text-[#9FB0A6]">{labels.leftSub}</div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onScrollToAbout();
            }}
            className="mx-auto sm:mx-0 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B1410]/65 border border-[#F4F1EA]/18 backdrop-blur-md text-[11px] sm:text-xs font-mono-tech font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#F4F1EA] hover:border-[#499F78] active:scale-95 transition-all cursor-pointer"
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
