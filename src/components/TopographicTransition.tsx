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

  if (isMobile) {
    return (
      <div
        aria-hidden="true"
        className="relative w-full py-12 px-5 bg-gradient-to-b from-[#0B1410] via-[#34493E] to-[#F5F3EC] overflow-hidden"
      >
        <div className="text-center">
          <span className="inline-block font-display font-extrabold uppercase tracking-[0.12em] text-xs text-[#F4F1EA]/90 bg-[#0B1410]/70 border border-[#F4F1EA]/15 px-4 py-2 rounded-full">
            {marqueeText}
          </span>
        </div>
      </div>
    );
  }

  return <DesktopMarqueeTransition marqueeText={marqueeText} />;
}
