import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { type UILabels } from '../data/portfolio';
import { MobileCanopyCurtain, DesktopCanopyCurtain } from './HeroCanopyCurtain';
import { useIsMobile } from '../hooks/useIsMobile';

interface HeroParallaxProps {
  labels: UILabels['hero'];
  onScrollToAbout: () => void;
}

/**
 * Dedicated Mobile Hero (<640px — identical on iOS and Android):
 * - Zero sticky trap (zero scroll drag, zero Safari address-bar jump)
 * - Direct GPU DOM rAF scroll driver (zero React re-renders per frame, zero Framer Motion useScroll overhead):
 *   botanical canopy curtains & display title respond smoothly 1:1 to finger scroll speed (both down and back up)
 * - Fuller, clearly visible botanical boughs framing left & right edges while keeping title & navbar crisp.
 */
function MobileHero({ labels, onScrollToAbout }: HeroParallaxProps) {
  const leftCanopyRef = useRef<HTMLDivElement>(null);
  const rightCanopyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const applyScrollFrame = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      const vh = Math.max(window.innerHeight || 720, 560);

      // Canopy parts wide 1:1 across the first ~38% of screen scroll (~260-320px)
      const pCanopy = Math.min(1, y / (vh * 0.38));
      // Smooth ease-out curve so parting feels responsive right from the first pixel
      const easedCanopy = 1 - Math.pow(1 - pCanopy, 1.65);

      const shiftPct = easedCanopy * 112;
      const rotDeg = easedCanopy * 10;
      const canopyScale = 1 + easedCanopy * 0.14;
      const canopyOpacity = Math.max(0, 1 - Math.max(0, (pCanopy - 0.15) / 0.85));

      if (leftCanopyRef.current) {
        leftCanopyRef.current.style.transform = `translate3d(${-shiftPct}%, 0, 0) rotate(${-rotDeg}deg) scale(${canopyScale})`;
        leftCanopyRef.current.style.opacity = String(canopyOpacity);
      }
      if (rightCanopyRef.current) {
        rightCanopyRef.current.style.transform = `translate3d(${shiftPct}%, 0, 0) rotate(${rotDeg}deg) scale(${canopyScale})`;
        rightCanopyRef.current.style.opacity = String(canopyOpacity);
      }

      // Title sinks subtly behind the bucket hat & fades before ever reaching navbar
      const pTitle = Math.min(1, y / (vh * 0.32));
      if (titleRef.current) {
        const titleY = pTitle * 34;
        const titleScale = 1 - pTitle * 0.06;
        const titleOpacity = Math.max(0, 1 - pTitle * 1.15);
        titleRef.current.style.transform = `translate3d(0, ${titleY}px, 0) scale(${titleScale})`;
        titleRef.current.style.opacity = String(titleOpacity);
      }

      // Subtle 3D depth parallax between landscape & subject cutout
      const pDepth = Math.min(1, y / vh);
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${pDepth * 28}px, 0) scale(${1 + pDepth * 0.06})`;
      }
      if (subjectRef.current) {
        subjectRef.current.style.transform = `translate3d(0, ${pDepth * 12}px, 0) scale(${1 + pDepth * 0.08})`;
      }

      // Scroll CTA fades out cleanly within the first 70px so it never ghosts over jacket
      if (ctaRef.current) {
        const pCta = Math.min(1, y / 70);
        ctaRef.current.style.transform = `translate3d(0, ${pCta * 12}px, 0)`;
        ctaRef.current.style.opacity = String(Math.max(0, 1 - pCta));
        ctaRef.current.style.pointerEvents = pCta > 0.6 ? 'none' : 'auto';
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applyScrollFrame);
    };

    applyScrollFrame();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[580px] w-full bg-[#0B1410] overflow-hidden"
    >
      {/* Layer 1: Portrait-Centered Background Landscape */}
      <div
        ref={bgRef}
        className="absolute inset-0 transform-gpu will-change-transform"
        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      >
        <img
          src="/images/hero-landscape.webp"
          alt="Yosanda wearing a Forestry jacket overlooking an Indonesian reservoir and mountain ridge"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[51.5%_center] brightness-[0.86] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/58 via-transparent to-[#0B1410]/92" />
      </div>

      {/* Layer 2: Portrait Editorial Header (cleanly framed between navbar & bucket hat) */}
      <div
        ref={titleRef}
        className="absolute inset-x-0 top-0 z-10 flex flex-col items-center justify-start pt-[14.5svh] px-6 text-center pointer-events-none select-none transform-gpu will-change-transform"
        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      >
        <div className="absolute top-[11svh] w-[82vw] h-36 rounded-full bg-[radial-gradient(closest-side,rgba(11,20,16,0.48),transparent)] -z-10" />

        <p className="mb-2.5 font-mono-tech text-[9.5px] min-[375px]:text-[10px] font-medium tracking-[0.13em] uppercase text-[#F4F1EA] bg-[#0B1410]/74 border border-[#F4F1EA]/20 px-3.5 py-1 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.32)] max-w-[88vw]">
          {labels.tagline}
        </p>
        <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.92] text-[#F4F1EA] [text-shadow:0_10px_28px_rgba(11,20,16,0.82)] text-[clamp(2.25rem,10.8vw,3.25rem)]">
          YOSANDA
          <span className="block">RIFKY</span>
        </h1>
      </div>

      {/* Layer 3: Pixel-Aligned Foreground Subject Cutout */}
      <div
        ref={subjectRef}
        className="absolute inset-0 z-20 pointer-events-none transform-gpu will-change-transform"
        style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      >
        <img
          src="/images/hero-subject.webp"
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[51.5%_center] brightness-[0.88] contrast-[1.05]"
        />
      </div>

      {/* Layer 3.5: Fuller Portrait Botanical Canopy driven 1:1 by GPU rAF scroll */}
      <MobileCanopyCurtain leftRef={leftCanopyRef} rightRef={rightCanopyRef} />

      {/* Bottom seamless dissolve into Dark Canopy About Section */}
      <div className="absolute inset-x-0 bottom-0 h-40 z-30 bg-gradient-to-t from-[#0B1410] via-[#0B1410]/72 to-transparent pointer-events-none" />

      {/* Scroll CTA pinned cleanly at bottom of 100svh; fades smoothly within first 70px */}
      <div
        ref={ctaRef}
        className="absolute inset-x-0 bottom-5 z-40 px-5 flex justify-center text-[#F4F1EA] will-change-transform"
      >
        <button
          type="button"
          onClick={onScrollToAbout}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1410]/82 border border-[#F4F1EA]/22 text-[10.5px] font-mono-tech font-medium uppercase tracking-[0.12em] text-[#F4F1EA] active:scale-95 transition-transform touch-manipulation cursor-pointer"
        >
          <span>{labels.scrollCta}</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#D97736] animate-bounce" />
        </button>
      </div>
    </section>
  );
}

/**
 * Dedicated Desktop / Landscape Hero (>=640px):
 * Exact original deploy (c2b8361) choreography, height, filters, and curves — untouched by mobile edits.
 */
function DesktopHero({ labels, onScrollToAbout }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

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
      className="relative h-[195vh] w-full bg-[#0B1410]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Layer 1: Background Landscape (Reservoir, Hills, Misty Ridge) */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/hero-landscape.webp"
            alt="Yosanda wearing a Forestry jacket overlooking an Indonesian reservoir and mountain ridge"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.06] saturate-[0.92]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1410]/45 via-transparent to-[#0B1410]/80" />
        </motion.div>

        {/* Layer 2: Giant Editorial Display Type BEHIND Yosanda's silhouette */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center pointer-events-none select-none will-change-transform"
        >
          <div className="absolute w-[min(92vw,900px)] h-56 rounded-full bg-[#0B1410]/32 blur-3xl -z-10" />

          <p className="mb-4 font-mono-tech text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] bg-[#0B1410]/55 backdrop-blur-sm border border-[#F4F1EA]/20 px-4 py-1.5 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.3)] max-w-[92vw]">
            {labels.tagline}
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[#F4F1EA] drop-shadow-[0_14px_38px_rgba(11,20,16,0.72)] text-[clamp(2.7rem,11vw,8.8rem)]">
            YOSANDA
            <span className="block">RIFKY</span>
          </h1>
        </motion.div>

        {/* Layer 3: Pixel-Aligned Foreground Subject Cutout (Bucket Hat + KEHUTANAN Jacket) */}
        <motion.div
          style={{ scale: subjectScale, y: subjectY }}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <img
            src="/images/hero-subject.webp"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center brightness-[0.84] contrast-[1.06]"
          />
        </motion.div>

        {/* Layer 3.5: Refined Botanical Forest-Edge Framing (parts & fades smoothly on scroll) */}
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
            className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0B1410]/70 backdrop-blur-md border border-[#F4F1EA]/20 text-xs font-mono-tech font-medium uppercase tracking-[0.14em] text-[#F4F1EA] hover:border-[#499F78] transition-colors cursor-pointer"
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
  const isMobile = useIsMobile();
  return isMobile ? <MobileHero {...props} /> : <DesktopHero {...props} />;
}
