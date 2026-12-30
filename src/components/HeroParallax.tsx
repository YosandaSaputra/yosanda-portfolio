import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { type UILabels } from '../data/portfolio';
import { MobileCanopyCurtain, DesktopCanopyCurtain } from './HeroCanopyCurtain';

interface HeroParallaxProps {
  labels: UILabels['hero'];
  onScrollToAbout: () => void;
}

const GPU_STYLE = {
  backfaceVisibility: 'hidden' as const,
  WebkitBackfaceVisibility: 'hidden' as const,
};

/**
 * Dedicated Mobile Hero (<640px — identical on iOS and Android):
 * - Portrait-proportioned framing (centers hat & KEHUTANAN jacket cleanly at 51.5% X)
 * - Clean vertical rhythm: Navbar clear zone -> Tagline & Display Title -> Subject -> CTA
 * - Crisp 24lvh micro-sticky (~190px): canopy curtains part wide left & right on the very
 *   first half-swipe, then About Me immediately rises with zero sticky drag.
 */
function MobileHero({ labels, onScrollToAbout }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Direct 1:1 scroll transforms (no spring lag)
  const bgScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const textY = useTransform(scrollYProgress, [0, 0.8], ['0%', '-10%']);
  const textScale = useTransform(scrollYProgress, [0, 0.7], [0.99, 1.04]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 0.82], [1, 1, 0]);

  const subjectScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.09]);
  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);

  const canopyFade = useTransform(scrollYProgress, [0.46, 0.9], [0, 0.88]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[124lvh] w-full bg-[#0B1410]"
    >
      <div className="sticky top-0 h-[100lvh] w-full overflow-hidden">
        {/* Layer 1: Portrait-Centered Background Landscape */}
        <motion.div
          style={{ scale: bgScale, y: bgY, ...GPU_STYLE }}
          className="absolute inset-0 transform-gpu will-change-transform"
        >
          <img
            src="/images/hero-landscape.jpg"
            alt="Yosanda wearing a Forestry jacket overlooking an Indonesian reservoir and mountain ridge"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-[51.5%_center]"
          />
          <div className="absolute inset-0 bg-[#0B1410]/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/58 via-transparent to-[#0B1410]/88" />
        </motion.div>

        {/* Layer 2: Clean Portrait Editorial Header sitting strictly between navbar & bucket hat */}
        <motion.div
          style={{ y: textY, scale: textScale, opacity: textOpacity, ...GPU_STYLE }}
          className="absolute inset-x-0 top-0 h-[100svh] z-10 flex flex-col items-center justify-start pt-[13.5svh] px-5 text-center pointer-events-none select-none transform-gpu will-change-transform"
        >
          <div className="absolute top-[11svh] w-[86vw] h-40 rounded-full bg-[radial-gradient(closest-side,rgba(11,20,16,0.48),transparent)] -z-10" />

          <p className="mb-3 font-mono-tech text-[9.5px] min-[375px]:text-[10.5px] font-medium tracking-[0.14em] uppercase text-[#F4F1EA] bg-[#0B1410]/72 border border-[#F4F1EA]/20 px-3.5 py-1.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.32)] max-w-[90vw]">
            {labels.tagline}
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.92] text-[#F4F1EA] [text-shadow:0_10px_28px_rgba(11,20,16,0.82)] text-[clamp(2.55rem,12.2vw,3.75rem)]">
            YOSANDA
            <span className="block">RIFKY</span>
          </h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout (exact 51.5% match with landscape) */}
        <motion.div
          style={{ scale: subjectScale, y: subjectY, ...GPU_STYLE }}
          className="absolute inset-0 z-20 pointer-events-none transform-gpu will-change-transform"
        >
          <img
            src="/images/hero-subject.png"
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-[51.5%_center]"
          />
        </motion.div>

        {/* Layer 3.5: Portrait-Tailored Side Botanical Canopy (parts wide horizontally on first scroll) */}
        <MobileCanopyCurtain scrollYProgress={scrollYProgress} />

        {/* Bottom seamless dissolve into Dark Canopy About Section */}
        <div className="absolute inset-x-0 bottom-0 h-40 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/68 to-transparent pointer-events-none" />
        <motion.div
          style={{ opacity: canopyFade }}
          className="absolute inset-0 z-30 bg-[#0B1410] pointer-events-none"
        />

        {/* Scroll CTA pinned inside initial 100svh so never hidden by mobile address bar */}
        <div className="absolute top-0 inset-x-0 h-[100svh] z-40 pointer-events-none">
          <motion.div
            style={{ opacity: hintOpacity }}
            className="absolute inset-x-0 bottom-5 px-5 flex justify-center text-[#F4F1EA]"
          >
            <button
              type="button"
              onClick={onScrollToAbout}
              className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1410]/82 border border-[#F4F1EA]/22 text-[11px] font-mono-tech font-medium uppercase tracking-[0.12em] text-[#F4F1EA] active:scale-95 transition-transform touch-manipulation cursor-pointer"
            >
              <span>{labels.scrollCta}</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D97736] animate-bounce" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Dedicated Desktop / Landscape Hero (>=640px):
 * Preserves the full widescreen cinematic composition, lush left/right canopy curtains,
 * giant display typography rising behind the bucket hat & KEHUTANAN jacket, and corner metadata.
 */
function DesktopHero({ labels, onScrollToAbout }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.07]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const textY = useTransform(scrollYProgress, [0, 0.85], ['0%', '-18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.56, 0.9], [1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.72], [0.98, 1.04]);

  const subjectScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.09]);
  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);

  const canopyFade = useTransform(scrollYProgress, [0.58, 0.96], [0, 0.9]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[155vh] w-full bg-[#0B1410]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 1: Background Landscape */}
        <motion.div
          style={{ scale: bgScale, y: bgY, ...GPU_STYLE }}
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/48 via-transparent to-[#0B1410]/84" />
        </motion.div>

        {/* Layer 2: Giant Editorial Display Type BEHIND Yosanda's silhouette */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale, ...GPU_STYLE }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center pointer-events-none select-none transform-gpu will-change-transform"
        >
          <div className="absolute w-[min(92vw,860px)] h-52 rounded-full bg-[radial-gradient(closest-side,rgba(11,20,16,0.42),transparent)] -z-10" />

          <p className="mb-4 font-mono-tech text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] bg-[#0B1410]/68 border border-[#F4F1EA]/20 px-4 py-1.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.3)]">
            {labels.tagline}
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#F4F1EA] [text-shadow:0_12px_32px_rgba(11,20,16,0.78)] text-[clamp(4.2rem,10.5vw,8.8rem)]">
            YOSANDA
            <span className="block">RIFKY</span>
          </h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout */}
        <motion.div
          style={{ scale: subjectScale, y: subjectY, ...GPU_STYLE }}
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

        {/* Layer 3.5: Full Lush Botanical Side Canopy Framing */}
        <DesktopCanopyCurtain scrollYProgress={scrollYProgress} />

        {/* Bottom seamless dissolve into Dark Canopy About Section */}
        <div className="absolute inset-x-0 bottom-0 h-44 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/65 to-transparent pointer-events-none" />
        <motion.div
          style={{ opacity: canopyFade }}
          className="absolute inset-0 z-30 bg-[#0B1410] pointer-events-none"
        />

        {/* Corner Metadata & Scroll Prompt */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute inset-x-0 bottom-7 z-40 max-w-6xl mx-auto px-6 flex items-end justify-between text-[#F4F1EA]"
        >
          <div className="font-mono-tech text-xs text-[#F4F1EA]/85 space-y-0.5">
            <div>{labels.leftTop}</div>
            <div className="text-[#9FB0A6]">{labels.leftSub}</div>
          </div>

          <button
            type="button"
            onClick={onScrollToAbout}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B1410]/78 border border-[#F4F1EA]/20 text-xs font-mono-tech font-medium uppercase tracking-[0.14em] text-[#F4F1EA] hover:border-[#499F78] active:scale-95 transition-all cursor-pointer"
          >
            <span>{labels.scrollCta}</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#D97736] animate-bounce" />
          </button>

          <div className="font-mono-tech text-xs text-right text-[#F4F1EA]/85 space-y-0.5">
            <div>{labels.rightTop}</div>
            <div className="text-[#9FB0A6]">{labels.rightSub}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function HeroParallax(props: HeroParallaxProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return isMobile ? <MobileHero {...props} /> : <DesktopHero {...props} />;
}
