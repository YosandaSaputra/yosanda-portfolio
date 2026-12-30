import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface TopographicTransitionProps {
  marqueeText: string;
}

function DesktopMarqueeTransition({ marqueeText }: TopographicTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 500,
    damping: 45,
    mass: 1,
    restDelta: 0.0005,
  });

  const xShift = useTransform(smoothProgress, [0.08, 0.92], ['32vw', '-68%']);
  const textScale = useTransform(smoothProgress, [0.15, 0.55, 0.9], [0.96, 1.02, 1.05]);
  const lightReveal = useTransform(smoothProgress, [0.34, 0.64], [0, 1]);
  const darkTextOpacity = useTransform(smoothProgress, [0.36, 0.58], [1, 0]);
  const lightTextOpacity = useTransform(smoothProgress, [0.42, 0.66], [0, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-[145vh] w-full bg-[#0B1410]"
    >
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        <motion.div
          style={{ opacity: lightReveal }}
          className="absolute inset-0 bg-topo-light pointer-events-none"
        />

        <motion.div
          style={{ x: xShift, scale: textScale }}
          className="relative z-10 whitespace-nowrap select-none transform-gpu will-change-transform px-8"
        >
          <motion.span
            style={{ opacity: darkTextOpacity }}
            className="block font-display font-black uppercase tracking-[-0.03em] leading-none text-[#F4F1EA] text-[clamp(2.4rem,6.8vw,5.8rem)]"
          >
            {marqueeText}
          </motion.span>
          <motion.span
            style={{ opacity: lightTextOpacity }}
            className="absolute inset-0 px-8 font-display font-black uppercase tracking-[-0.03em] leading-none text-[#13221B] text-[clamp(2.4rem,6.8vw,5.8rem)]"
          >
            {marqueeText}
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Mobile Topographic Marquee Transition (<640px — identical on iOS & Android):
 * Restores the exact dark-to-light topographic contour reveal & horizontal sliding
 * display marquee from desktop, scaled cleanly for portrait screens with a lightweight
 * 15lvh sticky travel so it feels crisp and never drags.
 */
function MobileMarqueeTransition({ marqueeText }: TopographicTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xShift = useTransform(scrollYProgress, [0.06, 0.94], ['46vw', '-82%']);
  const textScale = useTransform(scrollYProgress, [0.15, 0.55, 0.9], [0.96, 1.02, 1.05]);
  const lightReveal = useTransform(scrollYProgress, [0.3, 0.62], [0, 1]);
  const darkTextOpacity = useTransform(scrollYProgress, [0.32, 0.56], [1, 0]);
  const lightTextOpacity = useTransform(scrollYProgress, [0.38, 0.62], [0, 1]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-[115lvh] w-full bg-topo-dark"
    >
      <div className="sticky top-0 h-[100lvh] w-full flex items-center overflow-hidden">
        <motion.div
          style={{ opacity: lightReveal }}
          className="absolute inset-0 bg-topo-light pointer-events-none"
        />

        <motion.div
          style={{
            x: xShift,
            scale: textScale,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className="relative z-10 whitespace-nowrap select-none transform-gpu will-change-transform px-6"
        >
          <motion.span
            style={{ opacity: darkTextOpacity }}
            className="block font-display font-black uppercase tracking-[-0.03em] leading-none text-[#F4F1EA] text-[clamp(2.25rem,11.5vw,3.4rem)]"
          >
            {marqueeText}
          </motion.span>
          <motion.span
            style={{ opacity: lightTextOpacity }}
            className="absolute inset-0 px-6 font-display font-black uppercase tracking-[-0.03em] leading-none text-[#13221B] text-[clamp(2.25rem,11.5vw,3.4rem)]"
          >
            {marqueeText}
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}

export function TopographicTransition({ marqueeText }: TopographicTransitionProps) {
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

  return isMobile ? (
    <MobileMarqueeTransition marqueeText={marqueeText} />
  ) : (
    <DesktopMarqueeTransition marqueeText={marqueeText} />
  );
}
