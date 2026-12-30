import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';

interface TopographicTransitionProps {
  marqueeText: string;
}

/**
 * Exact original deploy (c2b8361) Desktop Topographic Marquee Transition — untouched by mobile edits.
 */
function DesktopMarqueeTransition({ marqueeText }: TopographicTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xShift = useTransform(scrollYProgress, [0.08, 0.92], ['32vw', '-68%']);
  const textScale = useTransform(scrollYProgress, [0.15, 0.55, 0.9], [0.96, 1.02, 1.05]);
  const lightReveal = useTransform(scrollYProgress, [0.34, 0.64], [0, 1]);
  const darkTextOpacity = useTransform(scrollYProgress, [0.36, 0.58], [1, 0]);
  const lightTextOpacity = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);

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
          className="relative z-10 whitespace-nowrap select-none will-change-transform px-8"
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
 * Compact, mobile-proportioned dark-to-light contour gradient bridge with a pure CSS GPU
 * continuous marquee (zero sticky trap, zero JS scroll-scrubbing stutter, readable full title).
 */
function MobileMarqueeTransition({ marqueeText }: TopographicTransitionProps) {
  const phrase = `${marqueeText}   •   `;
  return (
    <div
      aria-hidden="true"
      className="relative w-full py-16 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(180deg, #0B1410 0%, #1C2E25 28%, #5F7066 56%, #CFD3C8 82%, #F5F3EC 100%)',
      }}
    >
      {/* Subtle topographic contour overlay matching dark & light sections */}
      <div className="absolute inset-0 bg-topo-light opacity-25 pointer-events-none" />

      {/* Continuous 60/120fps GPU CSS marquee */}
      <div className="relative z-10 overflow-hidden py-3 border-y border-[#F4F1EA]/18">
        <div className="animate-mobile-marquee">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="shrink-0 pr-6 font-display font-black uppercase tracking-[-0.02em] leading-none text-[#F4F1EA] [text-shadow:0_2px_14px_rgba(11,20,16,0.35)] text-[1.45rem] min-[390px]:text-[1.65rem]"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TopographicTransition({ marqueeText }: TopographicTransitionProps) {
  const isMobile = useIsMobile();

  return isMobile ? (
    <MobileMarqueeTransition marqueeText={marqueeText} />
  ) : (
    <DesktopMarqueeTransition marqueeText={marqueeText} />
  );
}
