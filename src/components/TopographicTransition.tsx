import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface TopographicTransitionProps {
  marqueeText: string;
}

export function TopographicTransition({ marqueeText }: TopographicTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Horizontal scroll-linked slide tuned for desktop editorial sweep
  const xShift = useTransform(scrollYProgress, [0.08, 0.92], ['32vw', '-68%']);
  const textScale = useTransform(scrollYProgress, [0.15, 0.55, 0.9], [0.96, 1.02, 1.05]);
  const lightReveal = useTransform(scrollYProgress, [0.34, 0.64], [0, 1]);
  const darkTextOpacity = useTransform(scrollYProgress, [0.36, 0.58], [1, 0]);
  const lightTextOpacity = useTransform(scrollYProgress, [0.42, 0.66], [0, 1]);

  return (
    <>
      {/* Compact dark-to-light bridge on mobile (eliminates empty 1-screen gap) */}
      <div
        aria-hidden="true"
        className="sm:hidden relative w-full py-12 px-5 bg-gradient-to-b from-[#0B1410] via-[#34493E] to-[#F5F3EC] overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="inline-block font-display font-extrabold uppercase tracking-[0.12em] text-xs text-[#F4F1EA]/90 bg-[#0B1410]/55 backdrop-blur-sm border border-[#F4F1EA]/15 px-4 py-2 rounded-full">
            {marqueeText}
          </span>
        </motion.div>
      </div>

      {/* Full scroll-linked marquee reveal on tablet & desktop */}
      <div
        ref={ref}
        aria-hidden="true"
        className="hidden sm:block relative h-[145vh] w-full bg-[#0B1410]"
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
    </>
  );
}
